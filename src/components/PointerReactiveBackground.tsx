import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../utils/theme';
import {
  buildSparseHexNodeAnchors,
  computeHexNodeResponse,
  findActivePortLinks,
  findPointerConnections,
  getPointyHexVertices,
  shouldEnableInteractivePointer,
} from '../utils/pointerEffectLogic';

interface PointerReactiveBackgroundProps {
  theme: ThemeMode;
}

interface AnimatedHexNode {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  scale: number;
  intensity: number;
}

const NODE_SPACING = 112;
const BASE_HEX_RADIUS = 5.5;
const INFLUENCE_RADIUS = 230;
const MAX_DISPLACEMENT = 8;
const MAX_LINK_DISTANCE = 170;
const POINTER_RAY_RADIUS = 180;
const MAX_POINTER_RAYS = 4;

function strokeHexagon(
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
): void {
  const vertices = getPointyHexVertices(cx, cy, radius);
  if (vertices.length !== 6) return;

  context.beginPath();
  context.moveTo(vertices[0].x, vertices[0].y);
  for (let index = 1; index < vertices.length; index++) {
    context.lineTo(vertices[index].x, vertices[index].y);
  }
  context.closePath();
}

export function PointerReactiveBackground({ theme }: PointerReactiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext('2d') ?? null;
    if (!canvas || !container || !context) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    let pointerEnabled = shouldEnableInteractivePointer({
      reducedMotion: reducedMotionQuery.matches,
      coarsePointer: coarsePointerQuery.matches,
    });
    let width = 0;
    let height = 0;
    let devicePixelRatio = 1;
    let nodes: AnimatedHexNode[] = [];
    let pointerX = -1;
    let pointerY = -1;
    let pointerActive = false;
    let pointerStrength = 0;
    let frameId = 0;
    let frameNeedsContinuation = false;

    const scheduleFrame = () => {
      if (!frameId && !document.hidden) {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const resizeCanvas = () => {
      const bounds = container.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * devicePixelRatio);
      canvas.height = Math.round(height * devicePixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      nodes = buildSparseHexNodeAnchors(width, height, NODE_SPACING).map((anchor) => ({
        anchorX: anchor.cx,
        anchorY: anchor.cy,
        x: anchor.cx,
        y: anchor.cy,
        scale: 1,
        intensity: 0,
      }));
      pointerActive = false;
      pointerStrength = 0;
      scheduleFrame();
    };

    const drawFrame = () => {
      frameId = 0;
      if (document.hidden) return;

      context.save();
      context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const targetPointerStrength = pointerEnabled && pointerActive ? 1 : 0;
      pointerStrength += (targetPointerStrength - pointerStrength) * 0.18;
      let isMoving = Math.abs(targetPointerStrength - pointerStrength) > 0.01;

      for (const node of nodes) {
        const response =
          pointerEnabled && pointerActive
            ? computeHexNodeResponse(
                node.anchorX,
                node.anchorY,
                pointerX,
                pointerY,
                INFLUENCE_RADIUS,
                MAX_DISPLACEMENT,
              )
            : { offsetX: 0, offsetY: 0, scale: 1, intensity: 0 };
        const targetX = node.anchorX + response.offsetX;
        const targetY = node.anchorY + response.offsetY;

        node.x += (targetX - node.x) * 0.18;
        node.y += (targetY - node.y) * 0.18;
        node.scale += (response.scale - node.scale) * 0.18;
        node.intensity += (response.intensity - node.intensity) * 0.18;

        if (
          Math.abs(targetX - node.x) > 0.08 ||
          Math.abs(targetY - node.y) > 0.08 ||
          Math.abs(response.scale - node.scale) > 0.002 ||
          Math.abs(response.intensity - node.intensity) > 0.01
        ) {
          isMoving = true;
        }
      }

      const links = findActivePortLinks(nodes, MAX_LINK_DISTANCE, 0.14);
      for (const link of links) {
        const start = nodes[link.fromIndex];
        const end = nodes[link.toIndex];
        const alpha = link.strength * (isDark ? 0.3 : 0.24);
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.strokeStyle =
          start.intensity + end.intensity > 0.8
            ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
            : `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
        context.lineWidth = 0.7 + link.strength * 0.4;
        context.stroke();
      }

      if (pointerStrength > 0.03 && pointerEnabled) {
        const connections = findPointerConnections(
          nodes,
          pointerX,
          pointerY,
          POINTER_RAY_RADIUS,
          MAX_POINTER_RAYS,
        );
        for (const connection of connections) {
          const target = nodes[connection.nodeIndex];
          const alpha = connection.strength * pointerStrength * (isDark ? 0.32 : 0.26);
          const gradient = context.createLinearGradient(
            pointerX,
            pointerY,
            target.x,
            target.y,
          );
          gradient.addColorStop(
            0,
            isDark
              ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
              : `rgba(124, 58, 237, ${alpha.toFixed(3)})`,
          );
          gradient.addColorStop(
            1,
            isDark
              ? `rgba(167, 139, 250, ${(alpha * 0.7).toFixed(3)})`
              : `rgba(8, 145, 178, ${(alpha * 0.7).toFixed(3)})`,
          );
          context.beginPath();
          context.moveTo(pointerX, pointerY);
          context.lineTo(target.x, target.y);
          context.strokeStyle = gradient;
          context.lineWidth = 0.8 + connection.strength * 0.35;
          context.stroke();
        }

        strokeHexagon(context, pointerX, pointerY, 8);
        context.strokeStyle = isDark
          ? `rgba(34, 211, 238, ${(0.24 * pointerStrength).toFixed(3)})`
          : `rgba(124, 58, 237, ${(0.2 * pointerStrength).toFixed(3)})`;
        context.lineWidth = 0.8;
        context.stroke();
      }

      for (const node of nodes) {
        const active = node.intensity > 0.03;
        strokeHexagon(
          context,
          node.x,
          node.y,
          active ? BASE_HEX_RADIUS * node.scale : 4.5,
        );
        if (active) {
          context.fillStyle = `rgba(124, 58, 237, ${(node.intensity * 0.05).toFixed(3)})`;
          context.fill();
          const alpha = 0.12 + node.intensity * (isDark ? 0.42 : 0.34);
          context.strokeStyle =
            node.intensity > 0.4
              ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
              : `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
          context.lineWidth = 0.75 + node.intensity * 0.35;
          context.stroke();

          context.beginPath();
          context.arc(node.x, node.y, 1.1, 0, Math.PI * 2);
          context.fillStyle = `rgba(34, 211, 238, ${(0.18 + node.intensity * 0.48).toFixed(3)})`;
          context.fill();
        } else {
          context.strokeStyle = isDark
            ? 'rgba(148, 163, 184, 0.12)'
            : 'rgba(100, 116, 139, 0.10)';
          context.lineWidth = 0.65;
          context.stroke();
        }
      }

      context.restore();
      frameNeedsContinuation = isMoving;
      if (isMoving) scheduleFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerEnabled || event.pointerType === 'touch') return;
      const bounds = container.getBoundingClientRect();
      const nextX = event.clientX - bounds.left;
      const nextY = event.clientY - bounds.top;
      if (nextX < 0 || nextY < 0 || nextX > bounds.width || nextY > bounds.height) {
        handlePointerLeave();
        return;
      }
      if (pointerActive && nextX === pointerX && nextY === pointerY) return;
      pointerX = nextX;
      pointerY = nextY;
      pointerActive = true;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      if (!pointerActive) return;
      pointerActive = false;
      scheduleFrame();
    };

    const syncPointerCapability = () => {
      const enabled = shouldEnableInteractivePointer({
        reducedMotion: reducedMotionQuery.matches,
        coarsePointer: coarsePointerQuery.matches,
      });
      if (enabled === pointerEnabled) return;
      pointerEnabled = enabled;
      if (!enabled) {
        pointerActive = false;
        pointerStrength = 0;
        for (const node of nodes) {
          node.x = node.anchorX;
          node.y = node.anchorY;
          node.scale = 1;
          node.intensity = 0;
        }
      }
      scheduleFrame();
    };

    const handleVisibilityChange = () => {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        return;
      }
      if (!document.hidden && frameNeedsContinuation) scheduleFrame();
    };

    resizeCanvas();
    reducedMotionQuery.addEventListener('change', syncPointerCapability);
    coarsePointerQuery.addEventListener('change', syncPointerCapability);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handlePointerLeave, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      reducedMotionQuery.removeEventListener('change', syncPointerCapability);
      coarsePointerQuery.removeEventListener('change', syncPointerCapability);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handlePointerLeave);
      container.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="pointer-reactive-background"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

import { useEffect, useRef } from 'react';
import type { Language } from '../types/portfolio';

// Cloudflare Turnstile: desafio invisível que prova que quem envia é uma pessoa.
declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      remove: (widgetId: string) => void;
    };
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<void> | undefined;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = undefined;
        reject(new Error('turnstile_load_failed'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/** Renderiza o widget e devolve o token (string vazia quando expira ou falha). */
export function TurnstileWidget({
  siteKey,
  lang,
  onToken,
}: {
  siteKey: string;
  lang: Language;
  onToken: (token: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    let widgetId: string | undefined;
    let cancelled = false;

    const render = () => {
      if (cancelled || !ref.current || !window.turnstile) return;
      widgetId = window.turnstile.render(ref.current, {
        sitekey: siteKey,
        language: lang === 'pt' ? 'pt-BR' : 'en',
        theme: 'auto',
        callback: (token: string) => onTokenRef.current(token),
        'expired-callback': () => onTokenRef.current(''),
        'error-callback': () => onTokenRef.current(''),
      });
    };

    loadTurnstileScript().then(render).catch(() => onTokenRef.current(''));

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey, lang]);

  return <div ref={ref} className="min-h-[65px]" />;
}

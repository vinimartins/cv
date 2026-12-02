import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  GitBranch,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PortfolioCopy, ScenarioId, StageId } from '../types/portfolio';
import {
  advanceSimulationStep,
  approveHumanGate,
  collectVisibleLogs,
  createInitialSimulatorState,
  selectStageManually,
  SimulatorState,
  startSimulationRun,
} from '../utils/smithSimulator';

interface SmithOrchestratorProps {
  orchestrator: PortfolioCopy['orchestrator'];
}

const STAGE_ICONS: Record<StageId, typeof Cpu> = {
  routing: Cpu,
  hexagonal: GitBranch,
  quality: CheckCircle2,
  hitl: ShieldCheck,
};

export function SmithOrchestrator({ orchestrator }: SmithOrchestratorProps) {
  const [simState, setSimState] = useState<SimulatorState>(() =>
    createInitialSimulatorState('rls-migration'),
  );
  const terminalRef = useRef<HTMLDivElement>(null);

  const activeScenario =
    orchestrator.scenarios.find((s) => s.id === simState.scenarioId) ??
    orchestrator.scenarios[0];

  useEffect(() => {
    if (!simState.isRunning) {
      return;
    }
    const timer = window.setTimeout(() => {
      setSimState((prev) => advanceSimulationStep(prev, activeScenario));
    }, 950);

    return () => window.clearTimeout(timer);
  }, [simState, activeScenario]);

  const handleScenarioChange = (scenarioId: ScenarioId) => {
    setSimState(createInitialSimulatorState(scenarioId));
  };

  const handleStageSelect = (stageId: StageId) => {
    setSimState((prev) => selectStageManually(prev, stageId));
  };

  const handleSimulate = () => {
    setSimState((prev) => startSimulationRun(prev));
  };

  const handleReset = () => {
    setSimState((prev) => createInitialSimulatorState(prev.scenarioId));
  };

  const handleApproveGate = () => {
    setSimState((prev) => approveHumanGate(prev));
  };

  const visibleLogs = collectVisibleLogs(simState, activeScenario);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleLogs.length]);

  const currentStage =
    orchestrator.stages.find((s) => s.id === simState.activeStage) ??
    orchestrator.stages[0];

  return (
    <section
      id="architecture"
      className="border-b border-slate-200 bg-slate-50 py-16 transition-colors duration-150 dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
              01. SMITH / AEEComando
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              {orchestrator.sectionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {orchestrator.sectionSubtitle}
            </p>
          </div>

          {/* Simulation Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleSimulate}
              disabled={simState.isRunning}
              data-testid="simulate-run-button"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:focus-visible:ring-cyan-300 whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                {simState.isRunning
                  ? orchestrator.runningButton
                  : orchestrator.simulateButton}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>{orchestrator.resetButton}</span>
            </button>
          </div>
        </div>

        {/* Scenario Selector Bar */}
        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0F1524] sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
            {orchestrator.scenarioLabel}
          </div>
          <div
            role="tablist"
            aria-label={orchestrator.scenarioLabel}
            className="flex flex-wrap gap-1.5"
          >
            {orchestrator.scenarios.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleScenarioChange(scenario.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isSelected
                      ? 'border border-cyan-600/30 bg-cyan-50 text-cyan-700 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'border border-transparent bg-slate-100 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                  }`}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: 4 Pipeline Stages (Left) + Live Terminal Panel (Right) */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: 4 Interactive Pipeline Stages */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {orchestrator.stages.map((stage) => {
              const Icon = STAGE_ICONS[stage.id];
              const isActive = simState.activeStage === stage.id;
              const isCompleted = simState.completedStages.includes(stage.id);
              const isCyan = stage.accent === 'cyan';

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSelect(stage.id)}
                  aria-current={isActive ? 'step' : undefined}
                  data-testid={`stage-btn-${stage.id}`}
                  className={`group w-full rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isActive
                      ? isCyan
                        ? 'border-cyan-600/60 bg-white shadow-xs dark:border-cyan-500/60 dark:bg-slate-900/95 dark:shadow-none'
                        : 'border-violet-600/60 bg-white shadow-xs dark:border-violet-500/60 dark:bg-slate-900/95 dark:shadow-none'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-[#0F1524]/70 dark:hover:border-slate-700 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums ${
                          isActive
                            ? isCyan
                              ? 'border-cyan-600/30 bg-cyan-50 text-cyan-700 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-300'
                              : 'border-violet-600/30 bg-violet-50 text-violet-700 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-300'
                            : isCompleted
                              ? 'border-emerald-600/25 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                              : 'border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                            {stage.stepNumber}
                          </span>
                          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-base">
                            {stage.title}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {stage.summary}
                        </p>
                        {isActive && (
                          <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {stage.detail}
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {isCompleted ? 'PASS' : isActive ? 'ACTIVE' : 'IDLE'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Execution Terminal Panel (kept high-contrast obsidian console in both themes) */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#080B13] shadow-sm dark:shadow-none lg:col-span-6">
            {/* Terminal Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0D1322] px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-slate-100">
                  {orchestrator.terminalTitle}
                </span>
              </div>
              <div className="font-mono text-xs text-slate-400 tabular-nums">
                {orchestrator.stageLabel} {currentStage.stepNumber} / 04 · {currentStage.metricsLabel}
              </div>
            </div>

            {/* Active Routing Metadata Strip */}
            <div className="grid grid-cols-1 gap-2 border-b border-slate-800/80 bg-[#0A0F1B] px-4 py-3 text-xs sm:grid-cols-3">
              <div>
                <span className="block font-mono text-[11px] text-slate-400">
                  {orchestrator.riskLabel}
                </span>
                <span
                  className={`font-mono font-semibold ${
                    activeScenario.riskLevel === 'HIGH'
                      ? 'text-amber-300'
                      : 'text-cyan-300'
                  }`}
                >
                  {activeScenario.riskLevel}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] text-slate-400">
                  {orchestrator.providerLabel}
                </span>
                <span className="font-mono text-slate-200">
                  {activeScenario.primaryProvider}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] text-slate-400">
                  {orchestrator.fallbackLabel}
                </span>
                <span className="font-mono text-slate-300">
                  {activeScenario.fallbackProvider}
                </span>
              </div>
            </div>

            {/* Task Title Banner */}
            <div className="border-b border-slate-800/60 px-4 py-2.5 font-mono text-xs text-slate-300">
              $ smith run --task &quot;{activeScenario.taskTitle}&quot;
            </div>

            {/* Streaming Log Output */}
            <div
              ref={terminalRef}
              data-testid="smith-terminal-logs"
              className="terminal-scroll flex-1 space-y-2.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
              style={{ minHeight: '240px', maxHeight: '350px' }}
            >
              {visibleLogs.map((entry, idx) => {
                const levelColor =
                  entry.level === 'PASS' || entry.level === 'DONE'
                    ? 'text-emerald-400'
                    : entry.level === 'GATE'
                      ? 'text-amber-300'
                      : entry.level === 'ROUTE'
                        ? 'text-violet-300'
                        : 'text-cyan-300';

                return (
                  <div
                    key={`${entry.timestamp}-${idx}`}
                    className="grid grid-cols-[64px_54px_1fr] items-baseline gap-2"
                  >
                    <span className="text-slate-500 tabular-nums">
                      {entry.timestamp}
                    </span>
                    <span className={`font-semibold ${levelColor}`}>
                      [{entry.level}]
                    </span>
                    <span className="text-slate-200">
                      <span className="text-slate-400">{entry.actor}:</span>{' '}
                      {entry.message}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Human-in-the-Loop Interactive Checkpoint */}
            {simState.activeStage === 'hitl' && activeScenario.requiresHumanGate && (
              <div className="border-t border-slate-800 bg-[#0D1322] p-4">
                {!simState.approved ? (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold text-amber-300">
                        {orchestrator.gateWaitingTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {orchestrator.gateWaitingDesc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleApproveGate}
                      data-testid="approve-gate-button"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 whitespace-nowrap shrink-0"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>{orchestrator.approveGateButton}</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{orchestrator.gateApprovedLabel}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

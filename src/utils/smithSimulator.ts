import { LogLine, ScenarioDefinition, StageId } from '../types/portfolio';

export const STAGE_ORDER: StageId[] = ['routing', 'hexagonal', 'quality', 'hitl'];

export interface SimulatorState {
  scenarioId: ScenarioDefinition['id'];
  activeStage: StageId;
  completedStages: StageId[];
  isRunning: boolean;
  awaitingApproval: boolean;
  approved: boolean;
}

export function createInitialSimulatorState(
  scenarioId: ScenarioDefinition['id'] = 'rls-migration',
): SimulatorState {
  return {
    scenarioId,
    activeStage: 'routing',
    completedStages: [],
    isRunning: false,
    awaitingApproval: false,
    approved: false,
  };
}

export function selectStageManually(state: SimulatorState, stageId: StageId): SimulatorState {
  const stageIdx = STAGE_ORDER.indexOf(stageId);
  const completedStages = STAGE_ORDER.slice(0, stageIdx);
  return {
    ...state,
    activeStage: stageId,
    completedStages,
    isRunning: false,
    awaitingApproval: stageId === 'hitl' && !state.approved,
  };
}

export function startSimulationRun(state: SimulatorState): SimulatorState {
  return {
    ...state,
    activeStage: 'routing',
    completedStages: [],
    isRunning: true,
    awaitingApproval: false,
    approved: false,
  };
}

export function advanceSimulationStep(
  state: SimulatorState,
  scenario: ScenarioDefinition,
): SimulatorState {
  if (!state.isRunning) {
    return state;
  }

  const currentIdx = STAGE_ORDER.indexOf(state.activeStage);
  if (currentIdx === -1) {
    return { ...state, isRunning: false };
  }

  const completedWithCurrent = Array.from(
    new Set([...state.completedStages, state.activeStage]),
  );

  // If we haven't reached the final stage yet, move to next stage
  if (currentIdx < STAGE_ORDER.length - 1) {
    const nextStage = STAGE_ORDER[currentIdx + 1];
    return {
      ...state,
      activeStage: nextStage,
      completedStages: completedWithCurrent,
    };
  }

  // At final stage ('hitl')
  if (scenario.requiresHumanGate && !state.approved) {
    return {
      ...state,
      isRunning: false,
      awaitingApproval: true,
      completedStages: ['routing', 'hexagonal', 'quality'],
    };
  }

  return {
    ...state,
    isRunning: false,
    awaitingApproval: false,
    completedStages: [...STAGE_ORDER],
  };
}

export function approveHumanGate(state: SimulatorState): SimulatorState {
  return {
    ...state,
    activeStage: 'hitl',
    completedStages: [...STAGE_ORDER],
    isRunning: false,
    awaitingApproval: false,
    approved: true,
  };
}

export function collectVisibleLogs(
  state: SimulatorState,
  scenario: ScenarioDefinition,
): LogLine[] {
  const activeIdx = STAGE_ORDER.indexOf(state.activeStage);
  const stagesToShow = STAGE_ORDER.slice(0, activeIdx + 1);
  const logs: LogLine[] = [];

  for (const stageId of stagesToShow) {
    logs.push(...scenario.logsByStage[stageId]);
  }

  if (state.approved && state.activeStage === 'hitl') {
    logs.push(scenario.approvalLog);
  }

  return logs;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceSimulationStep,
  approveHumanGate,
  collectVisibleLogs,
  createInitialSimulatorState,
  selectStageManually,
  startSimulationRun,
} from './smithSimulator';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';

test('simulation steps through all 4 stages and pauses at human gate for high-risk scenario', () => {
  const scenario = PORTFOLIO_CONTENT.en.orchestrator.scenarios.find(
    (item) => item.id === 'rls-migration',
  );
  assert.ok(scenario);

  let state = startSimulationRun(createInitialSimulatorState('rls-migration'));
  assert.equal(state.activeStage, 'routing');
  assert.equal(state.isRunning, true);

  state = advanceSimulationStep(state, scenario);
  assert.equal(state.activeStage, 'hexagonal');

  state = advanceSimulationStep(state, scenario);
  assert.equal(state.activeStage, 'quality');

  state = advanceSimulationStep(state, scenario);
  assert.equal(state.activeStage, 'hitl');

  state = advanceSimulationStep(state, scenario);
  assert.equal(state.isRunning, false);
  assert.equal(state.awaitingApproval, true);
  assert.equal(state.approved, false);

  state = approveHumanGate(state);
  assert.equal(state.awaitingApproval, false);
  assert.equal(state.approved, true);
  assert.deepEqual(state.completedStages, ['routing', 'hexagonal', 'quality', 'hitl']);

  const logs = collectVisibleLogs(state, scenario);
  assert.equal(logs[logs.length - 1]?.actor, 'vinicius.martins');
});

test('low/medium risk scenario auto-completes without pausing for approval', () => {
  const scenario = PORTFOLIO_CONTENT.en.orchestrator.scenarios.find(
    (item) => item.id === 'booking-flow',
  );
  assert.ok(scenario);

  let state = startSimulationRun(createInitialSimulatorState('booking-flow'));
  state = advanceSimulationStep(state, scenario);
  state = advanceSimulationStep(state, scenario);
  state = advanceSimulationStep(state, scenario);
  state = advanceSimulationStep(state, scenario);

  assert.equal(state.isRunning, false);
  assert.equal(state.awaitingApproval, false);
  assert.deepEqual(state.completedStages, ['routing', 'hexagonal', 'quality', 'hitl']);
});

test('manual stage selection updates completed stages and visible logs', () => {
  const scenario = PORTFOLIO_CONTENT.pt.orchestrator.scenarios[0];
  const state = selectStageManually(createInitialSimulatorState('rls-migration'), 'quality');
  assert.equal(state.activeStage, 'quality');
  assert.deepEqual(state.completedStages, ['routing', 'hexagonal']);

  const logs = collectVisibleLogs(state, scenario);
  assert.equal(
    logs.length,
    scenario.logsByStage.routing.length +
      scenario.logsByStage.hexagonal.length +
      scenario.logsByStage.quality.length,
  );
});

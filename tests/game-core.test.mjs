import test from 'node:test';
import assert from 'node:assert/strict';

import { advanceTime, createGame, renderGameToText, resetGame, togglePause } from '../src/game-core.js';

test('advanceTime drains the clock while running', () => {
  const state = createGame(20260426);
  resetGame(state, 20260426, true);

  advanceTime(state, 1000);

  assert.equal(state.remainingMs, 179000);
});

test('pause blocks clock drain', () => {
  const state = createGame(20260426);
  resetGame(state, 20260426, true);
  togglePause(state);

  advanceTime(state, 1000);

  assert.equal(state.remainingMs, 180000);
  assert.equal(JSON.parse(renderGameToText(state)).phase, 'paused');
});

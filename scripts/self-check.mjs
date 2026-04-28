import { createGame, renderGameToText, resetGame } from '../src/game-core.js';

const state = createGame(20260426);
resetGame(state, 20260426, true);

const payload = JSON.parse(renderGameToText(state));

if (payload.phase !== 'running') {
  throw new Error(`self-check failed: expected running phase, got ${payload.phase}`);
}

if (typeof payload.remainingMs !== 'number' || payload.remainingMs <= 0) {
  throw new Error('self-check failed: remainingMs missing');
}

console.log('self-check complete');

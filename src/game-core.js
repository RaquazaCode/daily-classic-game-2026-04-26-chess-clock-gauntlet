const START_TIME_MS = 180000;

export function createGame(seed = 20260426) {
  return {
    seed,
    phase: 'title',
    roundIndex: 0,
    score: 0,
    remainingMs: START_TIME_MS,
    paused: false,
    status: 'scaffold'
  };
}

export function resetGame(state, seed = state.seed, autostart = false) {
  state.seed = seed;
  state.phase = autostart ? 'running' : 'title';
  state.roundIndex = 0;
  state.score = 0;
  state.remainingMs = START_TIME_MS;
  state.paused = false;
  state.status = autostart ? 'running' : 'ready';
  return state;
}

export function advanceTime(state, ms) {
  if (state.phase !== 'running' || state.paused) {
    return state;
  }

  state.remainingMs = Math.max(0, state.remainingMs - ms);
  if (state.remainingMs === 0) {
    state.phase = 'lost';
    state.status = 'time-up';
  }
  return state;
}

export function togglePause(state) {
  if (state.phase !== 'running' && state.phase !== 'paused') {
    return state;
  }

  state.paused = !state.paused;
  state.phase = state.paused ? 'paused' : 'running';
  state.status = state.paused ? 'paused' : 'running';
  return state;
}

export function renderGameToText(state) {
  return JSON.stringify({
    coordinateSystem: 'board origin is a8 at top-left, files increase right, ranks increase downward',
    phase: state.phase,
    roundIndex: state.roundIndex,
    score: state.score,
    remainingMs: state.remainingMs,
    paused: state.paused,
    status: state.status,
    pieces: []
  });
}

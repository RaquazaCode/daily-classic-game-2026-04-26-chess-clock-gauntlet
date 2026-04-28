import {
  advanceTime,
  createGame,
  renderGameToText,
  resetGame,
  togglePause
} from './game-core.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const state = createGame(20260426);

resetGame(state, 20260426, params.get('autostart') === '1');

function drawPanel(x, y, w, h, title, lines) {
  ctx.fillStyle = '#f4e6c6';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#7d5433';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#2c1b12';
  ctx.font = '700 24px Georgia';
  ctx.fillText(title, x + 20, y + 34);

  ctx.font = '18px Georgia';
  lines.forEach((line, index) => {
    ctx.fillText(line, x + 20, y + 74 + index * 30);
  });
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#dbc291';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawPanel(48, 48, 640, 640, 'Time Attack Chess', [
    'Scaffold build in progress.',
    'The deterministic tactical gauntlet will load here.',
    'Press Enter to start once the final implementation lands.',
    'Press P to pause and R/N for reset actions.'
  ]);

  drawPanel(730, 48, 340, 300, 'Status', [
    `Phase: ${state.phase}`,
    `Round: ${state.roundIndex + 1}`,
    `Score: ${state.score}`,
    `Clock: ${(state.remainingMs / 1000).toFixed(1)}s`,
    `State: ${state.status}`
  ]);

  drawPanel(730, 380, 340, 308, 'Hooks', [
    'window.advanceTime(ms)',
    'window.render_game_to_text()',
    'Mouse/keyboard input is wired in the final pass.',
    'Use this scaffold only for the initial repo commit.'
  ]);
}

window.advanceTime = (ms) => {
  advanceTime(state, ms);
  render();
};

window.render_game_to_text = () => renderGameToText(state);

window.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    resetGame(state, state.seed, true);
  } else if (event.key.toLowerCase() === 'p') {
    togglePause(state);
  } else if (event.key.toLowerCase() === 'r' || event.key.toLowerCase() === 'n') {
    resetGame(state, state.seed, true);
  }

  render();
});

render();

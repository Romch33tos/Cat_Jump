import { highScore } from './game/state.js';
import { generateLevel } from './game/levelGenerator.js';
import { update } from './game/physics.js';
import { draw } from './game/renderer.js';
import { initInput, startNewRun } from './game/input.js';
import { persistHighScoreOnLeave } from './core/storage.js';

function boot() {
  const canvas = document.getElementById('gameCanvas');
  if (!canvas) {
    console.error('Canvas #gameCanvas не найден');
    return;
  }
  canvas.width = 540;
  canvas.height = 960;
  canvas.style.width = '100%';
  canvas.style.height = '100%';

  startNewRun(false);
  for (let l = 1; l <= Math.max(20, highScore + 8); l++) generateLevel(l);
  initInput();
  persistHighScoreOnLeave(() => {
    try { return parseInt(localStorage.getItem('cozy_cat_jump_hi_v6') || '0', 10) || 0; } catch { return 0; }
  });

  let lastTime = 0, acc = 0;
  function loop(ts) {
    if (!lastTime) lastTime = ts;
    acc += Math.min(100, ts - lastTime);
    lastTime = ts;
    while (acc >= 1000 / 60) { update(); acc -= 1000 / 60; }
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

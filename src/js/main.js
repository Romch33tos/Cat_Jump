import { STATE, STEP_Y } from './core/constants.js';
import { highScore } from './game/state.js';
import { generateLevel } from './game/levelGenerator.js';
import { update } from './game/physics.js';
import { draw } from './game/renderer.js';
import { initInput, startNewRun } from './game/input.js';

startNewRun(false);
for (let l = 1; l <= Math.max(20, highScore + 8); l++) generateLevel(l);
initInput();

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

import { GAME_W } from '../core/constants.js';
import { ctx } from '../game/state.js';
import { roundRect } from '../core/utils.js';

export function drawPauseOverlay() {
  ctx.fillStyle = 'rgba(35,31,54,0.84)'; roundRect(60, 350, GAME_W - 120, 195, 22); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffe066'; ctx.font = '900 32px "Quicksand", sans-serif'; ctx.fillText('ПАУЗА', GAME_W / 2, 428);
  ctx.fillStyle = '#fff'; ctx.font = '600 19px "Quicksand", sans-serif'; ctx.fillText('Нажмите для продолжения', GAME_W / 2, 488);
}

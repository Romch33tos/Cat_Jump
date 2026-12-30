import { GAME_W } from '../core/constants.js';
import { ctx } from '../game/state.js';
import { roundRect } from '../core/utils.js';

export function drawHUDButtons(muted) {
  const out = '#332c3d';
  ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  roundRect(GAME_W - 96, 16, 34, 34, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = out;
  roundRect(GAME_W - 86, 25, 4.5, 16, 2); ctx.fill();
  roundRect(GAME_W - 76.5, 25, 4.5, 16, 2); ctx.fill();

  ctx.fillStyle = '#ff922b';
  roundRect(GAME_W - 52, 16, 34, 34, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = out;
  ctx.beginPath(); ctx.moveTo(GAME_W - 44, 29); ctx.lineTo(GAME_W - 39, 29); ctx.lineTo(GAME_W - 33, 24);
  ctx.lineTo(GAME_W - 33, 42); ctx.lineTo(GAME_W - 39, 37); ctx.lineTo(GAME_W - 44, 37); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = out; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  if (!muted) {
    ctx.beginPath(); ctx.arc(GAME_W - 32, 33, 4, -0.7, 0.7); ctx.stroke();
    ctx.beginPath(); ctx.arc(GAME_W - 32, 33, 7.5, -0.7, 0.7); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(GAME_W - 30, 29); ctx.lineTo(GAME_W - 24, 37);
    ctx.moveTo(GAME_W - 24, 29); ctx.lineTo(GAME_W - 30, 37); ctx.stroke();
  }
}

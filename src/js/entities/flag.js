import { ctx } from '../game/state.js';
import { roundRect } from '../core/utils.js';

export function drawCuteFlag(x, y, frame) {
  ctx.save();
  const out = '#332c3d', wave = Math.sin(frame * 0.14) * 2.5;
  ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = out; ctx.lineWidth = 2.2;
  roundRect(x - 4, y + 24, 15, 5.5, 2.7); ctx.fill(); ctx.stroke();
  roundRect(x + 1, y, 4.5, 26, 2.2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff5e5b';
  ctx.beginPath(); ctx.moveTo(x + 5, y + 2); ctx.quadraticCurveTo(x + 16, y + 1 - wave, x + 28, y + 4 + wave);
  ctx.lineTo(x + 26, y + 14 + wave); ctx.quadraticCurveTo(x + 15, y + 12 - wave, x + 5, y + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

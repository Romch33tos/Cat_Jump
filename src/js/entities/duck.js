import { ctx } from '../game/state.js';

export function drawCuteDuck(x, y, dir, frame) {
  ctx.save();
  const out = '#332c3d';
  ctx.translate(x + 18, y + 12 + Math.sin(frame * 0.1) * 2.5);
  if (dir === 'left') ctx.scale(-1, 1);
  ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = out; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(-2, 3, 14.5, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(7, -5, 8.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff8c3b';
  ctx.beginPath(); ctx.ellipse(15, -4, 5.2, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = out; ctx.beginPath(); ctx.arc(9, -6.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

import { ctx } from '../game/state.js';
import { drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteCrab(x, y, dir, isJumping, frame, inBath = false) {
  ctx.save();
  const out = '#332c3d', snap = inBath ? Math.sin(frame * 0.22) * 0.25 : (isJumping ? -0.35 : Math.sin(frame * 0.15) * 0.18);
  ctx.translate(x + 25, y + 14);
  if (dir === 'left') ctx.scale(-1, 1);
  if (!inBath) {
    ctx.strokeStyle = out; ctx.lineWidth = 3; ctx.lineCap = 'round';
    [-15, -7, 7, 15].forEach((lx, i) => {
      ctx.beginPath(); ctx.moveTo(lx * 0.7, 5); ctx.lineTo(lx, 12 + (isJumping ? 4 : Math.sin(frame * 0.2 + i) * 2.5)); ctx.stroke();
    });
  }
  [-1, 1].forEach(s => {
    ctx.save(); ctx.translate(s * 16, -2); ctx.rotate(s * snap);
    ctx.fillStyle = '#ff6b6b'; ctx.strokeStyle = out; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -5, 7.5, 0.22 * Math.PI, 1.78 * Math.PI); ctx.lineTo(0, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  });
  ctx.fillStyle = '#ff5e5b'; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(0, 1, 18.5, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  [-6, 6].forEach(ex => {
    drawSoftCircle(ex, -8.5, 4, '#fff', out, 2);
    ctx.fillStyle = out; ctx.beginPath(); ctx.arc(ex + 0.8, -8.5, 1.8, 0, Math.PI * 2); ctx.fill();
  });
  if (inBath) drawFoamHat(0, -12, frame, 0.8);
  ctx.restore();
}

import { ctx } from '../game/state.js';
import { roundRect, drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteFrog(x, y, dir, isJumping, frame, inBath = false) {
  ctx.save();
  const out = '#332c3d';
  ctx.translate(x + 25, y + 14);
  if (dir === 'left') ctx.scale(-1, 1);

  if (!inBath) {
    ctx.fillStyle = '#51cf66'; ctx.strokeStyle = out; ctx.lineWidth = 2.3;
    const legOff = isJumping ? 7 : 0;
    roundRect(-17 - legOff, 3 + legOff * 0.5, 11, 8, 4); ctx.fill(); ctx.stroke();
    roundRect(6 + legOff, 5 + legOff * 0.5, 10, 7, 3.5); ctx.fill(); ctx.stroke();
  }

  const fGrad = ctx.createLinearGradient(0, -10, 0, 12);
  fGrad.addColorStop(0, '#8ce99a'); fGrad.addColorStop(1, '#40c057');
  ctx.fillStyle = fGrad; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(0, 1, 18, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#d3f9d8';
  ctx.beginPath(); ctx.ellipse(2, 5, 12, 6, 0, 0, Math.PI * 2); ctx.fill();

  [-6, 7].forEach(ex => {
    drawSoftCircle(ex, -9.5, 5.2, '#8ce99a', out, 2.2);
    drawSoftCircle(ex, -9.5, 3.5, '#fff', null, 0);
    ctx.fillStyle = out; ctx.beginPath(); ctx.arc(ex + 0.8, -9.5, 1.8, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = 'rgba(255,130,160,0.65)';
  ctx.beginPath(); ctx.ellipse(-8, 1, 3, 1.8, 0, 0, Math.PI * 2); ctx.ellipse(11, 1, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = out; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(2, 1, 4.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();

  if (inBath) drawFoamHat(0, -13, frame, 0.78);
  ctx.restore();
}

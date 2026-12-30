import { ctx } from '../game/state.js';
import { roundRect, drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteAlienCatUFO(x, y, dir, frame, inBath = false) {
  ctx.save();
  const out = '#332c3d';
  ctx.translate(x + 25, y + 14);
  if (dir === 'left') ctx.scale(-1, 1);

  ctx.fillStyle = 'rgba(180, 240, 255, 0.55)'; ctx.strokeStyle = out; ctx.lineWidth = 2.1;
  ctx.beginPath(); ctx.arc(0, -4, 13.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#8ce99a'; ctx.strokeStyle = out; ctx.lineWidth = 1.8;
  roundRect(-7.5, -11, 15, 10, 5); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(-8, -16); ctx.moveTo(6, -10); ctx.lineTo(8, -16); ctx.stroke();
  drawSoftCircle(-8, -16.5, 2, '#ffe066', out, 1.3);
  drawSoftCircle(8, -16.5, 2, '#ffe066', out, 1.3);
  ctx.fillStyle = out;
  ctx.beginPath(); ctx.arc(-2.5, -6.5, 1.6, 0, Math.PI * 2); ctx.arc(3.5, -6.5, 1.6, 0, Math.PI * 2); ctx.fill();

  const ufoGrad = ctx.createLinearGradient(0, -4, 0, 8);
  ufoGrad.addColorStop(0, '#e599f7'); ufoGrad.addColorStop(1, '#9c36b5');
  ctx.fillStyle = ufoGrad; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(0, 2, 21, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  [-11, 0, 11].forEach((lx, i) => {
    const on = Math.floor(frame * 0.15 + i) % 2 === 0;
    ctx.fillStyle = on ? '#ffe066' : '#74c0fc';
    ctx.beginPath(); ctx.arc(lx, 2.5, 2.3, 0, Math.PI * 2); ctx.fill();
  });

  if (inBath) drawFoamHat(0, -18, frame, 0.78);
  ctx.restore();
}

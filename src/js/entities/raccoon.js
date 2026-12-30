import { ctx } from '../game/state.js';
import { roundRect, drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteRaccoon(x, y, dir, isJumping, frame, inBath = false) {
  ctx.save();
  const out = '#332c3d';
  ctx.translate(x + 25, y + 14);
  if (dir === 'left') ctx.scale(-1, 1);

  if (!inBath) {
    ctx.save(); ctx.translate(-15, 2); ctx.rotate(isJumping ? -0.4 : Math.sin(frame * 0.12) * 0.15);
    ctx.fillStyle = '#868e96'; ctx.strokeStyle = out; ctx.lineWidth = 2.2;
    roundRect(-16, -5, 18, 9, 4.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#343a40';
    ctx.fillRect(-12, -4, 3.5, 7); ctx.fillRect(-5, -4, 3.5, 7);
    ctx.restore();

    ctx.fillStyle = '#495057'; ctx.strokeStyle = out; ctx.lineWidth = 2.2;
    roundRect(-11, 8, 7, 6, 3); ctx.fill(); ctx.stroke();
    roundRect(5, 8, 7, 6, 3); ctx.fill(); ctx.stroke();
  }

  ctx.fillStyle = '#adb5bd'; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  roundRect(-15, -9, 31, 21, 10.5); ctx.fill(); ctx.stroke();

  [-8, 9].forEach(ux => {
    ctx.fillStyle = '#868e96';
    ctx.beginPath(); ctx.arc(ux, -10, 4.8, Math.PI, 0); ctx.fill(); ctx.stroke();
  });

  ctx.fillStyle = '#343a40';
  roundRect(-9, -4, 22, 7.5, 3.8); ctx.fill();

  [-3, 8].forEach(ex => {
    drawSoftCircle(ex, -0.5, 2.6, '#fff', null, 0);
    ctx.fillStyle = out; ctx.beginPath(); ctx.arc(ex + 0.5, -0.5, 1.4, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = '#f1f3f5';
  ctx.beginPath(); ctx.ellipse(3, 5, 6.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = out; ctx.beginPath(); ctx.arc(4, 3.8, 2, 0, Math.PI * 2); ctx.fill();

  if (inBath) drawFoamHat(1, -12, frame, 0.8);
  ctx.restore();
}

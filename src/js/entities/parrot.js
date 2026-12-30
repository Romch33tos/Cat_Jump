import { ctx } from '../game/state.js';
import { drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteParrot(x, y, dir, frame, inBath = false) {
  ctx.save();
  const out = '#332c3d', wingY = Math.sin(frame * 0.34) * 5.5;
  ctx.translate(x + 25, y + 14);
  if (dir === 'left') ctx.scale(-1, 1);

  ctx.strokeStyle = out; ctx.lineWidth = 2.2;
  ctx.fillStyle = '#339af0';
  ctx.beginPath(); ctx.moveTo(-14, 1); ctx.lineTo(-25, -4); ctx.lineTo(-23, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd43b';
  ctx.beginPath(); ctx.moveTo(-14, 3); ctx.lineTo(-24, 5); ctx.lineTo(-21, 9); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ff5e5b'; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(-1, 1, 16, 11.5, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffd43b';
  ctx.beginPath(); ctx.moveTo(4, -10); ctx.quadraticCurveTo(2, -19, 9, -15); ctx.quadraticCurveTo(10, -19, 13, -11); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffe066';
  ctx.beginPath(); ctx.moveTo(12, -4); ctx.quadraticCurveTo(22, -4, 21, 4); ctx.quadraticCurveTo(16, 4, 12, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#51cf66';
  ctx.beginPath(); ctx.ellipse(-3, wingY * 0.45, 9.5, 5.5, wingY * 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  drawSoftCircle(8, -2.5, 3.8, '#fff', out, 1.8);
  ctx.fillStyle = out; ctx.beginPath(); ctx.arc(9, -2.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,160,180,0.7)'; ctx.beginPath(); ctx.arc(8, 2.5, 2.5, 0, Math.PI * 2); ctx.fill();

  if (inBath) drawFoamHat(3, -12, frame, 0.78);
  ctx.restore();
}

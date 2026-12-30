import { ctx } from '../game/state.js';
import { roundRect, drawSoftCircle, drawFoamHat } from '../core/utils.js';

export function drawCuteCat(x, y, dir, state, frame, sx = 1, sy = 1, stunned = false) {
  ctx.save();
  const cx = x + 30, cy = y + 24, out = '#332c3d', isJ = state === 'jump', br = Math.sin(frame * 0.08) * 0.8;
  ctx.translate(cx, cy);
  if (dir === 'left') ctx.scale(-1, 1);
  if (!isJ) {
    ctx.fillStyle = 'rgba(45,38,62,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 21, 24 * sx, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.translate(0, 20); ctx.scale(sx, sy); ctx.translate(0, -20);

  ctx.save(); ctx.translate(-16, 6);
  ctx.rotate((isJ ? -0.45 : -0.15) + Math.sin(frame * 0.11) * (isJ ? 0.36 : 0.18));
  ctx.lineCap = 'round'; ctx.lineWidth = 11; ctx.strokeStyle = out;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-18, -5, -15, -24); ctx.stroke();
  ctx.lineWidth = 7; ctx.strokeStyle = '#9ea7b8';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-18, -5, -15, -24); ctx.stroke();
  ctx.restore();

  const sp = isJ ? 7 : 0;
  ctx.strokeStyle = out; ctx.lineWidth = 2.4; ctx.fillStyle = '#6c7482';
  roundRect(-16 - sp * 0.5, 10 + sp * 0.25, 10, 11, 5); ctx.fill(); ctx.stroke();

  const bGrad = ctx.createLinearGradient(-18, -5, 16, 17);
  bGrad.addColorStop(0, '#b5bed0'); bGrad.addColorStop(1, '#687082');
  ctx.fillStyle = bGrad; roundRect(-18, -3 + br * 0.4, 35, 19, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(65,70,84,0.55)';
  roundRect(-11, -2 + br * 0.4, 4.5, 7, 2); ctx.fill();
  roundRect(-3, -2 + br * 0.4, 4.5, 8, 2); ctx.fill();

  roundRect(6 + sp * 0.6, 10 + sp * 0.25, 10, 11, 5); ctx.fillStyle = '#9aa3b5'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff5e5b'; roundRect(-2, -4 + br * 0.3, 21, 6.5, 3.2); ctx.fill(); ctx.stroke();
  drawSoftCircle(15, 1.5 + br * 0.3, 3.6, '#ffe066', out, 2);

  const hx = 8, hy = -14 + br * 0.6;
  ctx.fillStyle = '#798294';
  ctx.beginPath(); ctx.moveTo(hx + 4, hy - 6); ctx.quadraticCurveTo(hx + 10, hy - 23, hx + 16, hy - 6); ctx.closePath(); ctx.fill(); ctx.stroke();

  const hGrad = ctx.createRadialGradient(hx - 2, hy - 5, 2, hx + 2, hy, 20);
  hGrad.addColorStop(0, '#cad3e3'); hGrad.addColorStop(1, '#687082');
  ctx.fillStyle = hGrad; roundRect(hx - 14, hy - 12, 30, 23, 11.5); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#9aa3b5';
  ctx.beginPath(); ctx.moveTo(hx - 10, hy - 7); ctx.quadraticCurveTo(hx - 4, hy - 25, hx + 3, hy - 7); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffa6be';
  ctx.beginPath(); ctx.moveTo(hx - 7.5, hy - 8); ctx.quadraticCurveTo(hx - 4, hy - 19, hx, hy - 8); ctx.closePath(); ctx.fill();

  ctx.fillStyle = 'rgba(255,138,168,0.55)';
  ctx.beginPath(); ctx.ellipse(hx - 3, hy + 3.5, 3.6, 2.2, 0, 0, Math.PI * 2); ctx.ellipse(hx + 13, hy + 3.5, 3.2, 2.2, 0, 0, Math.PI * 2); ctx.fill();

  if (stunned) {
    ctx.strokeStyle = out; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx - 1, hy - 3); ctx.lineTo(hx + 3, hy + 1); ctx.moveTo(hx + 3, hy - 3); ctx.lineTo(hx - 1, hy + 1);
    ctx.moveTo(hx + 9, hy - 3); ctx.lineTo(hx + 13, hy + 1); ctx.moveTo(hx + 13, hy - 3); ctx.lineTo(hx + 9, hy + 1);
    ctx.stroke();
  } else {
    ctx.fillStyle = out;
    ctx.beginPath(); ctx.ellipse(hx + 1, hy - 1, 2.8, 3.8, 0, 0, Math.PI * 2); ctx.ellipse(hx + 11, hy - 1, 2.6, 3.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(hx + 0.2, hy - 2.4, 1.3, 0, Math.PI * 2); ctx.arc(hx + 10.2, hy - 2.4, 1.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ff8da8'; ctx.beginPath(); ctx.ellipse(hx + 6.5, hy + 2.5, 2.3, 1.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = out; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(hx + 4.8, hy + 4.5, 1.8, 0, Math.PI); ctx.arc(hx + 8.2, hy + 4.5, 1.8, 0, Math.PI); ctx.stroke();
  ctx.restore();

  if (stunned) {
    for (let s = 0; s < 3; s++) {
      const ang = frame * 0.16 + (s * Math.PI * 2) / 3;
      drawSoftCircle(cx + Math.cos(ang) * 20, cy - 28 + Math.sin(ang) * 6, 3.8, '#ffe066', out, 1.5);
    }
  }
}

export function drawCuteCatBath(x, y, frame) {
  ctx.save();
  const out = '#332c3d';
  ctx.translate(x + 30, y + 6 + Math.sin(frame * 0.1) * 2.5);
  ctx.fillStyle = '#9aa3b5'; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  roundRect(-16, -12, 32, 23, 11); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, -9); ctx.quadraticCurveTo(-8, -22, -2, -10);
  ctx.moveTo(13, -9); ctx.quadraticCurveTo(8, -22, 2, -10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffa6be';
  ctx.beginPath(); ctx.moveTo(-10.5, -10); ctx.quadraticCurveTo(-8, -17, -4.5, -10);
  ctx.moveTo(10.5, -10); ctx.quadraticCurveTo(8, -17, 4.5, -10); ctx.fill();
  ctx.fillStyle = 'rgba(255,138,168,0.7)';
  ctx.beginPath(); ctx.ellipse(-9, 2, 4, 2.3, 0, 0, Math.PI * 2); ctx.ellipse(9, 2, 4, 2.3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = out; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-6.5, -1, 3.2, Math.PI, 0); ctx.arc(6.5, -1, 3.2, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#ff8da8'; ctx.beginPath(); ctx.arc(0, 3, 2.2, 0, Math.PI * 2); ctx.fill();
  drawFoamHat(0, -14, frame, 1.15);
  ctx.restore();
}

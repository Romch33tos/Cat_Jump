import { ctx } from '../game/state.js';

export function roundRect(x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
}

export function drawSoftCircle(x, y, r, fill, stroke = '#332c3d', lw = 2.3) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}

export function drawFoamHat(cx, topY, frame, scale = 1) {
  ctx.save(); ctx.translate(cx, topY); ctx.scale(scale, scale);
  const dy = Math.sin(frame * 0.14) * 0.7;
  drawSoftCircle(-6, dy, 5, '#fff', '#a3d5ff', 1.5);
  drawSoftCircle(0, -3.5 + dy, 6.5, '#fff', '#a3d5ff', 1.5);
  drawSoftCircle(6, dy, 5, '#fff', '#a3d5ff', 1.5);
  ctx.restore();
}

export function lerpColor(h1, h2, t) {
  const c1 = parseInt(h1.slice(1), 16), c2 = parseInt(h2.slice(1), 16);
  const r = Math.round(((c1 >> 16) & 255) + (((c2 >> 16) & 255) - ((c1 >> 16) & 255)) * t);
  const g = Math.round(((c1 >> 8) & 255) + (((c2 >> 8) & 255) - ((c1 >> 8) & 255)) * t);
  const b = Math.round((c1 & 255) + ((c2 & 255) - (c1 & 255)) * t);
  return `rgb(${r},${g},${b})`;
}

export function wrapY(baseY, scroll, per) {
  return -240 + ((((baseY + scroll) % per + per) % per) / per) * (960 + 480);
}

export function edgeAlpha(y) {
  if (y < -120 || y > 960 + 120) return 0;
  if (y < 40) return (y + 120) / 160;
  if (y > 960 - 40) return (960 + 120 - y) / 160;
  return 1;
}

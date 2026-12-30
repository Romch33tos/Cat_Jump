import { GAME_W, BATH_PHRASES } from '../core/constants.js';
import { particles, floatingTexts } from './state.js';

export function spawnParticles(x, y, colors, count = 14, sc = 1) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, sp = (1.1 + Math.random() * 3.4) * sc;
    particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2, size: 3 + Math.random() * 2.5, color: colors[i % colors.length], life: 26 });
  }
}

export function spawnFloatingText(text, x, y, color) {
  floatingTexts.push({ text, x: Math.max(120, Math.min(GAME_W - 120, x)), y, vy: -0.95, color, life: 52 });
}

export function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.08;
    if (--p.life <= 0) particles.splice(i, 1);
  }
}

export function updateFloatingTexts() {
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const f = floatingTexts[i]; f.y += f.vy;
    if (--f.life <= 0) floatingTexts.splice(i, 1);
  }
}

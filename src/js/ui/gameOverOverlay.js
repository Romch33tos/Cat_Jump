import { GAME_W, RESTART_BTN_RECT } from '../core/constants.js';
import { ctx, frameCount, highScore, score, soapBubbles } from '../game/state.js';
import { roundRect } from '../core/utils.js';
import { drawCuteFrog } from '../entities/frog.js';
import { drawCuteAlienCatUFO } from '../entities/alienCatUfo.js';
import { drawCuteParrot } from '../entities/parrot.js';
import { drawCuteCrab } from '../entities/crab.js';
import { drawCuteRaccoon } from '../entities/raccoon.js';
import { drawCuteDuck } from '../entities/duck.js';
import { drawCuteCatBath } from '../entities/cat.js';

export function drawHappyBathPartyGameOver() {
  const out = '#332c3d';
  ctx.save();
  ctx.fillStyle = 'rgba(28, 25, 46, 0.72)'; ctx.fillRect(0, 0, GAME_W, 960);
  soapBubbles.forEach(b => {
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  ctx.fillStyle = 'rgba(255,253,247,0.98)'; ctx.strokeStyle = out; ctx.lineWidth = 3;
  roundRect(30, 118, GAME_W - 60, 725, 28); ctx.fill(); ctx.stroke();

  ctx.textAlign = 'center'; ctx.fillStyle = '#ff6b6b'; ctx.font = '900 28px "Quicksand", sans-serif';
  ctx.fillText('ВСЕ ВМЕСТЕ В ВАННОЙ!', GAME_W / 2, 172);
  ctx.fillStyle = '#4a4359'; ctx.font = '600 16px "Quicksand", sans-serif';
  ctx.fillText('Водичка оказалась тёплой и с ароматной пенкой —', GAME_W / 2, 204);
  ctx.fillText('котик и все друзья весело купаются вместе!', GAME_W / 2, 228);

  const px = 52, py = 258, pw = GAME_W - 104, ph = 268;
  ctx.save(); roundRect(px, py, pw, ph, 24); ctx.clip();
  ctx.fillStyle = '#d8f0ff'; ctx.fillRect(px, py, pw, ph);

  const r1 = py + 115, r2 = py + 195, b1 = Math.sin(frameCount * 0.08) * 3, b2 = Math.cos(frameCount * 0.08) * 3;
  ctx.save(); ctx.translate(px + 78, r1 - 12 + b1); ctx.scale(1.25, 1.25); drawCuteFrog(-25, -14, 'right', false, frameCount, true); ctx.restore();
  ctx.save(); ctx.translate(px + pw / 2, r1 - 14 + b2); ctx.scale(1.22, 1.22); drawCuteAlienCatUFO(-25, -14, 'left', frameCount, true); ctx.restore();
  ctx.save(); ctx.translate(px + pw - 78, r1 - 12 + b1); ctx.scale(1.25, 1.25); drawCuteParrot(-25, -14, 'left', frameCount, true); ctx.restore();

  ctx.fillStyle = '#74c0fc'; ctx.fillRect(px, r1, pw, ph - 115);
  ctx.fillStyle = '#fff';
  for (let fx = px; fx <= px + pw; fx += 22) { ctx.beginPath(); ctx.arc(fx, r1 + Math.sin(fx * 0.08 + frameCount * 0.1) * 2, 13, 0, Math.PI * 2); ctx.fill(); }

  ctx.save(); ctx.translate(px + 64, r2 - 10 + b2); ctx.scale(1.25, 1.25); drawCuteCrab(-25, -14, 'right', false, frameCount, true); ctx.restore();
  ctx.save(); ctx.translate(px + pw / 2 - 18, r2 - 6); ctx.scale(1.38, 1.38); drawCuteCatBath(-30, -6, frameCount); ctx.restore();
  ctx.save(); ctx.translate(px + pw / 2 + 54, r2 - 4 + b1); ctx.scale(1.25, 1.25); drawCuteDuck(-18, -12, 'left', frameCount); ctx.restore();
  ctx.save(); ctx.translate(px + pw - 64, r2 - 10 + b2); ctx.scale(1.25, 1.25); drawCuteRaccoon(-25, -14, 'left', false, frameCount, true); ctx.restore();

  ctx.fillStyle = '#fff';
  for (let fx = px; fx <= px + pw; fx += 20) { ctx.beginPath(); ctx.arc(fx, r2 + 12 + Math.cos(fx * 0.09 + frameCount * 0.12) * 2, 12, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(77,171,247,0.55)'; ctx.fillRect(px, r2 + 12, pw, ph);
  ctx.restore();

  ctx.strokeStyle = out; ctx.lineWidth = 2.8; roundRect(px, py, pw, ph, 24); ctx.stroke();

  ctx.fillStyle = '#f8f9fa'; ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 2;
  roundRect(66, 554, GAME_W - 132, 152, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = out; ctx.font = '800 24px "Quicksand", sans-serif'; ctx.fillText(`ПРОЙДЕНО ЯРУСОВ: ${score}`, GAME_W / 2, 606);
  ctx.fillStyle = '#e67700'; ctx.font = '900 22px "Quicksand", sans-serif'; ctx.fillText(`★ РЕКОРД: ${highScore} ★`, GAME_W / 2, 662);

  ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = out; ctx.lineWidth = 3;
  roundRect(RESTART_BTN_RECT.x, RESTART_BTN_RECT.y, RESTART_BTN_RECT.w, RESTART_BTN_RECT.h, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = out; ctx.font = '900 23px "Quicksand", sans-serif'; ctx.fillText('ЕЩЁ РАЗОК!', GAME_W / 2, RESTART_BTN_RECT.y + 40);
  ctx.restore();
}

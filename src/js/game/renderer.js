import {
  GAME_W, GAME_H, STEP_Y, BEACH_Y, STATE, BIOME_GRAD
} from '../core/constants.js';
import { lerpColor, wrapY, edgeAlpha, roundRect } from '../core/utils.js';
import {
  ctx, gameState, cameraY, frameCount, levelMap, enemies, particles,
  floatingTexts, recordFlag, cat, water, highScore, clouds, stars,
  soapBubbles, wrongDirectionShake, hasStartedClimbing, score
} from './state.js';
import { getBiomeByLevel } from './levelGenerator.js';
import { audio } from '../core/audio.js';
import { drawCuteCat, drawCuteCatBath } from '../entities/cat.js';
import { drawCuteCrab } from '../entities/crab.js';
import { drawCuteParrot } from '../entities/parrot.js';
import { drawCuteFrog } from '../entities/frog.js';
import { drawCuteRaccoon } from '../entities/raccoon.js';
import { drawCuteAlienCatUFO } from '../entities/alienCatUfo.js';
import { drawCuteFlag } from '../entities/flag.js';
import { drawCuteDuck } from '../entities/duck.js';
import { drawHUDButtons } from '../ui/hudButtons.js';
import { drawTitleOverlay } from '../ui/titleOverlay.js';
import { drawPauseOverlay } from '../ui/pauseOverlay.js';
import { drawHappyBathPartyGameOver } from '../ui/gameOverOverlay.js';

function drawBiomeLayer(b, alpha, farS, midS, topCol) {
  if (alpha <= 0.01) return;
  ctx.save(); ctx.globalAlpha = alpha;
  if (b <= 2) {
    clouds.forEach(c => {
      const ry = wrapY(c.y, farS, 1200), a = edgeAlpha(ry);
      if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= a * 0.92; ctx.fillStyle = '#fff';
      roundRect(c.x, ry + 12, c.w, 18, 9); ctx.fill();
      ctx.beginPath(); ctx.arc(c.x + c.w * 0.3, ry + 11, 14, 0, Math.PI * 2); ctx.arc(c.x + c.w * 0.62, ry + 8, 18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    const y1 = wrapY(180, midS, 1300), y2 = wrapY(760, midS, 1300);
    const ledgeCol = b === 0 ? '#e8cfa6' : (b === 1 ? '#e3be9b' : '#6da886');
    const leafCol = b === 0 ? '#a8d4a6' : (b === 1 ? '#b5c4a3' : '#84ba9b');
    [[y1, false], [y2, true]].forEach(([py, flip]) => {
      const a = edgeAlpha(py); if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = ledgeCol; roundRect(flip ? GAME_W - 48 : -14, py + 12, 62, 26, 13); ctx.fill();
      ctx.translate(flip ? GAME_W - 8 : 8, py + 14); if (flip) ctx.scale(-1, 1);
      ctx.fillStyle = leafCol;
      [0, 0.35, -0.25].forEach(ang => {
        ctx.save(); ctx.rotate(ang);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(48, -15, 92, 24); ctx.quadraticCurveTo(46, 13, 0, 8); ctx.closePath(); ctx.fill();
        ctx.restore();
      });
      ctx.restore();
    });
  } else if (b === 3) {
    const my = wrapY(220, farS * 0.5, 1400), a = edgeAlpha(my);
    if (a > 0.01) {
      ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = '#fff8d6'; ctx.beginPath(); ctx.arc(86, my, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = topCol; ctx.beginPath(); ctx.arc(96, my - 5, 19, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else {
    stars.forEach(s => {
      const sy = wrapY(s.y, farS, 1100);
      ctx.fillStyle = `rgba(255,250,240,${0.45 + 0.55 * Math.sin(frameCount * 0.08 + s.p)})`;
      ctx.beginPath(); ctx.arc(s.x, sy, s.r, 0, Math.PI * 2); ctx.fill();
    });
  }
  ctx.restore();
}

function drawBiomeBackground() {
  const cl = Math.max(0, -cameraY / STEP_Y), farS = -cameraY * 0.2, midS = -cameraY * 0.38;
  const b = Math.min(5, Math.floor(cl / 70)), nb = Math.min(5, b + 1), lp = cl % 70;
  const t = (b < 5 && lp >= 48) ? -(Math.cos(Math.PI * ((lp - 48) / 22)) - 1) / 2 : 0;
  const topCol = lerpColor(BIOME_GRAD[b][0], BIOME_GRAD[nb][0], t);
  const botCol = lerpColor(BIOME_GRAD[b][1], BIOME_GRAD[nb][1], t);
  const g = ctx.createLinearGradient(0, 0, 0, GAME_H);
  g.addColorStop(0, topCol); g.addColorStop(1, botCol);
  ctx.fillStyle = g; ctx.fillRect(0, 0, GAME_W, GAME_H);
  drawBiomeLayer(b, 1 - t, farS, midS, topCol);
  if (t > 0.01) drawBiomeLayer(nb, t, farS, midS, topCol);
}

function drawPlatform(p) {
  const x = p.x, y = p.y - cameraY, w = p.w, h = p.h, out = '#332c3d';
  if (y < -45 || y > GAME_H + 45) return;
  ctx.fillStyle = 'rgba(40,34,56,0.14)'; roundRect(x + 3, y + 6, w, h, 9); ctx.fill();
  const cols = [['#ebba86', '#96f272'], ['#f2eae0', '#74b832'], ['#d19564', '#529c3b'], ['#63677a', '#b8c0de'], ['#f4f7ff', '#7d879e']][p.biome];
  ctx.fillStyle = cols[0]; ctx.strokeStyle = out; ctx.lineWidth = 2.4;
  roundRect(x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = cols[1]; roundRect(x, y, w, 9, 7); ctx.fill();
  roundRect(x, y, w, h, 8); ctx.stroke();
}

function drawWaterAndBeach() {
  const wy = water.y - cameraY, by = BEACH_Y - cameraY, out = '#332c3d';
  if (gameState !== STATE.GAMEOVER && wy <= GAME_H + 30) drawCuteDuck(water.duckX, wy - 14, water.duckDir > 0 ? 'right' : 'left', frameCount);
  if (gameState === STATE.TITLE || !hasStartedClimbing) {
    ctx.fillStyle = '#fad6a5'; ctx.fillRect(0, by, GAME_W, 28);
    ctx.strokeStyle = out; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, by); ctx.lineTo(GAME_W, by); ctx.stroke();
    ctx.fillStyle = '#63b3f5'; ctx.fillRect(0, wy, GAME_W, GAME_H - wy);
    ctx.fillStyle = '#fff';
    for (let x = 0; x < GAME_W; x += 24) { roundRect(x + 2, wy - 2, 18, 5.5, 2.7); ctx.fill(); }
  } else if (wy <= GAME_H + 30) {
    ctx.fillStyle = 'rgba(99,179,245,0.92)';
    ctx.beginPath(); ctx.moveTo(0, GAME_H + 60);
    for (let x = 0; x <= GAME_W; x += 12) ctx.lineTo(x, wy + Math.sin(x * 0.04 + frameCount * 0.14) * 4.5);
    ctx.lineTo(GAME_W, GAME_H + 60); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4.5;
    ctx.beginPath();
    for (let x = 0; x <= GAME_W; x += 12) {
      const wv = Math.sin(x * 0.04 + frameCount * 0.14) * 4.5;
      if (x === 0) ctx.moveTo(x, wy + wv); else ctx.lineTo(x, wy + wv);
    }
    ctx.stroke();
  }
}

export function draw() {
  drawBiomeBackground();
  for (const d of levelMap.values()) d.plats.forEach(drawPlatform);
  if (recordFlag && !recordFlag.collected) {
    const fy = recordFlag.y - cameraY;
    if (fy > -50 && fy < GAME_H + 50) drawCuteFlag(recordFlag.x, fy, frameCount);
  }

  enemies.forEach(en => {
    const ey = en.y - cameraY;
    if (ey < -60 || ey > GAME_H + 60) return;
    ctx.save();
    if (!en.alive) ctx.globalAlpha = Math.max(0, 1 - en.poofAnim / 12);
    if (en.type === 'crab') drawCuteCrab(en.x, ey, en.dir, en.jumpState === 'jump', frameCount);
    else if (en.type === 'parrot') drawCuteParrot(en.x, ey, en.dir, frameCount);
    else if (en.type === 'frog') drawCuteFrog(en.x, ey, en.dir, en.jumpState === 'jump', frameCount);
    else if (en.type === 'raccoon') drawCuteRaccoon(en.x, ey, en.dir, en.jumpState === 'jump', frameCount);
    else if (en.type === 'ufo') drawCuteAlienCatUFO(en.x, ey, en.dir, frameCount);
    ctx.restore();
  });

  if (gameState === STATE.BATH_ANIM) {
    drawCuteCatBath(cat.splashX, water.y - cameraY - 12, frameCount);
  } else if (gameState === STATE.PLAYING || gameState === STATE.PAUSED) {
    let sx = 1, sy = 1;
    if (cat.isJumping) {
      const st = Math.sin((cat.jumpProgress / cat.jumpDuration) * Math.PI) * 0.14;
      sx = 1 - st * 0.6; sy = 1 + st;
    } else if (cat.squashTimer > 0) {
      const sq = Math.sin((cat.squashTimer / 8) * Math.PI) * 0.16;
      sx = 1 + sq; sy = 1 - sq;
    }
    const sh = wrongDirectionShake > 0 ? Math.sin(wrongDirectionShake * 1.8) * 4.5 : 0;
    const stn = cat.slowTimer > 0 ? Math.sin(frameCount * 0.8) * 2.5 : 0;
    drawCuteCat(cat.x + sh + stn, cat.y - cameraY, cat.dir, cat.isJumping ? 'jump' : 'stand', frameCount, sx, sy, cat.slowTimer > 0);
  }

  drawWaterAndBeach();

  particles.forEach(p => { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y - cameraY, p.size, 0, Math.PI * 2); ctx.fill(); });

  floatingTexts.forEach(ft => {
    const fy = ft.y - cameraY;
    ctx.save(); ctx.globalAlpha = Math.min(1, ft.life / 14);
    ctx.font = '800 17px "Quicksand", sans-serif';
    const pw = ctx.measureText(ft.text).width + 24;
    ctx.fillStyle = 'rgba(255,253,247,0.94)'; ctx.strokeStyle = '#332c3d'; ctx.lineWidth = 2;
    roundRect(ft.x - pw / 2, fy - 21, pw, 30, 15); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ft.x - 5, fy + 9); ctx.lineTo(ft.x, fy + 15); ctx.lineTo(ft.x + 5, fy + 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = ft.color === '#ff8787' ? '#d6336c' : '#e67700';
    ctx.fillText(ft.text, ft.x, fy - 1);
    ctx.restore();
  });

  if (gameState !== STATE.TITLE) {
    const b = getBiomeByLevel(Math.floor(Math.max(0, -cameraY / STEP_Y)));
    ctx.textAlign = 'left'; ctx.font = '900 32px "Quicksand", sans-serif';
    ctx.fillStyle = (b === 3 || b === 5) ? '#fff' : '#332c3d';
    ctx.fillText(String(score), 18, 42);
    ctx.font = '800 18px "Quicksand", sans-serif';
    ctx.fillStyle = (b === 3 || b === 5) ? '#b8c0de' : '#736c82';
    ctx.fillText(`HI ${String(highScore).padStart(3, '0')}`, 18, 66);
  }
  drawHUDButtons(audio.muted);

  if (gameState === STATE.TITLE) drawTitleOverlay();
  if (gameState === STATE.PAUSED) drawPauseOverlay();
  if (gameState === STATE.GAMEOVER) drawHappyBathPartyGameOver();
}

import {
  GAME_W, GAME_H, STEP_Y, BEACH_Y, STATE, BONK_PHRASES, BATH_PHRASES,
  COL_X, PLAT_W
} from '../core/constants.js';
import { audio } from '../core/audio.js';
import { saveHighScore } from '../core/storage.js';
import { spawnParticles, spawnFloatingText, updateParticles, updateFloatingTexts } from './particles.js';
import {
  cat, water, levelMap, enemies, recordFlag,
  gameState, setGameState, score, setScore, cameraY, setCameraY,
  frameCount, incrementFrame, setBathAnimTimer, decrementBathAnimTimer,
  wrongDirectionShake, decrementWrongDirectionShake,
  hasStartedClimbing, setHasStartedClimbing, highScore, setHighScore,
  clouds, soapBubbles
} from './state.js';

export function checkCollisions() {
  const cx = cat.x + 30, cy = cat.y + 21;
  for (const en of enemies) {
    if (!en.alive) continue;
    const ex = en.x + 25, ey = en.y + 14;
    const dx = Math.abs(cx - ex), dy = Math.abs(cy - ey);
    if (cat.isJumping && cat.targetLevel === en.lvl && cat.jumpProgress >= cat.jumpDuration * 0.55 && dx < 46 && dy < 38) {
      en.alive = false; cat.slowTimer = 14; audio.playStomp();
      spawnParticles(ex, ey, ['#fff', '#ffe066', '#74c0fc'], 16, 1.3);
      spawnFloatingText(BATH_PHRASES[Math.floor(Math.random() * BATH_PHRASES.length)], ex, en.y - 16, '#ffe066');
    } else if (!cat.isJumping && cat.stunImmunity <= 0 && en.lvl === cat.level && dx < 40 && dy < 30) {
      cat.slowTimer = 28; cat.stunImmunity = 42; cat.squashTimer = 10; audio.playBonk();
      spawnParticles(cx, cy, ['#ffe066', '#ffa8a8', '#fff'], 14, 1.2);
      spawnFloatingText(BONK_PHRASES[Math.floor(Math.random() * BONK_PHRASES.length)], cx, cat.y - 20, '#ff8787');
    }
  }
}

export function update() {
  incrementFrame();
  clouds.forEach(c => { c.x += c.s; if (c.x > GAME_W + 60) c.x = -c.w - 60; });
  soapBubbles.forEach(b => { b.y -= b.s; b.x += Math.sin(frameCount * 0.04 + b.p) * 0.45; if (b.y < -30) { b.y = GAME_H + 30; b.x = 40 + Math.random() * (GAME_W - 80); } });
  decrementWrongDirectionShake();
  if (cat.squashTimer > 0) cat.squashTimer--;
  if (cat.slowTimer > 0) cat.slowTimer--;
  if (cat.stunImmunity > 0) cat.stunImmunity--;

  if (gameState === STATE.TITLE || gameState === STATE.GAMEOVER) {
    water.duckX += 0.6 * water.duckDir;
    if (water.duckX > GAME_W - 55) water.duckDir = -1;
    if (water.duckX < 55) water.duckDir = 1;
    return;
  }
  if (gameState === STATE.PAUSED) return;
  if (gameState === STATE.BATH_ANIM) {
    updateParticles();
    if (decrementBathAnimTimer() <= 0) setGameState(STATE.GAMEOVER);
    return;
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    const en = enemies[i];
    if (!en.alive) { if (++en.poofAnim > 12) enemies.splice(i, 1); continue; }
    if (en.type === 'crab' || en.type === 'frog' || en.type === 'raccoon') {
      if (en.jumpState === 'wait') {
        en.y = en.baseY;
        if (--en.jumpTimer <= 0) {
          en.jumpState = 'jump'; en.jumpProg = 0; en.fromX = en.x;
          en.col = 1 - en.col; en.toX = COL_X[en.col] + Math.floor(PLAT_W / 2) - 25;
          en.dir = en.col === 1 ? 'right' : 'left';
        }
      } else {
        const t = Math.min(1, ++en.jumpProg / en.jumpDur);
        const st = -(Math.cos(Math.PI * t) - 1) / 2;
        en.x = en.fromX + (en.toX - en.fromX) * st;
        en.y = en.baseY - Math.sin(t * Math.PI) * (en.type === 'frog' ? 68 : 56);
        if (t >= 1) { en.x = en.toX; en.y = en.baseY; en.jumpState = 'wait'; en.jumpTimer = 36 + Math.floor(Math.random() * 18); }
      }
    } else {
      const px = en.x;
      en.patrolT += en.patrolSpeed;
      en.x = en.minX + (en.maxX - en.minX) * (0.5 - 0.5 * Math.cos(en.patrolT));
      en.dir = en.x >= px ? 'right' : 'left';
      en.y = en.baseY + Math.sin(frameCount * 0.09 + en.phase) * 7;
    }
    if (en.y > cameraY + GAME_H + 150) enemies.splice(i, 1);
  }

  if (cat.isJumping) {
    const t = Math.min(1, ++cat.jumpProgress / cat.jumpDuration);
    const st = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    cat.x = cat.startX + (cat.targetX - cat.startX) * st;
    cat.y = cat.startY + (cat.targetY - cat.startY) * st - 64 * Math.sin(t * Math.PI);
    checkCollisions();
    if (t >= 1) {
      Object.assign(cat, { isJumping: false, x: cat.targetX, y: cat.targetY, col: cat.targetCol, level: cat.targetLevel, squashTimer: 8 });
      setScore(cat.level);
      if (score > highScore) { setHighScore(score); saveHighScore(score); }
      checkCollisions();
      if (cat.slowTimer === 0) { audio.playLand(); spawnParticles(cat.x + 30, cat.y + cat.h, ['#fff'], 4, 0.4); }
      if (recordFlag && !recordFlag.collected && recordFlag.lvl === cat.level && recordFlag.col === cat.col) {
        recordFlag.collected = true; audio.playRecordFlag();
        spawnParticles(recordFlag.x + 12, recordFlag.y + 12, ['#ffe066', '#ff6b6b', '#fff'], 18, 1.4);
        spawnFloatingText('НОВЫЙ РЕКОРД!', recordFlag.x + 12, recordFlag.y - 16, '#ffe066');
      }
    }
  } else {
    checkCollisions();
  }

  const targetCamY = Math.min(0, (BEACH_Y - cat.level * STEP_Y) - GAME_H * 0.65);
  setCameraY(cameraY + (targetCamY - cameraY) * 0.14);
  if (hasStartedClimbing) {
    water.y -= 1.1 + Math.min(1.35, score / 380);
    if (water.y > cameraY + GAME_H + 30) water.y = cameraY + GAME_H + 30;
  }
  water.duckX += 0.72 * water.duckDir;
  if (water.duckX > GAME_W - 52) water.duckDir = -1;
  if (water.duckX < 26) water.duckDir = 1;

  if (hasStartedClimbing && cat.y + cat.h >= water.y + 4) {
    cat.y = water.y - 12;
    if (score > highScore) { setHighScore(score); saveHighScore(score); }
    setGameState(STATE.BATH_ANIM); setBathAnimTimer(76); cat.splashX = cat.x; audio.playSplash();
    spawnParticles(cat.x + 30, water.y, ['#fff', '#74c0fc', '#d0ebff'], 24, 1.4);
    return;
  }

  for (const [k, d] of levelMap.entries()) if (d.y > cameraY + GAME_H + 220) levelMap.delete(k);
  updateParticles();
  updateFloatingTexts();
}

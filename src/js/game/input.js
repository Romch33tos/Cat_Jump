import { GAME_W, GAME_H, STATE, PLAY_BTN_RECT, RESTART_BTN_RECT, COL_X, BEACH_Y, STEP_Y } from '../core/constants.js';
import { audio } from '../core/audio.js';
import {
  cat, canvas, gameState, setGameState, levelMap, recordFlag,
  setScore, setCameraY, setBathAnimTimer, setWrongDirectionShake,
  setHasStartedClimbing, setEnemies, setParticles, setFloatingTexts,
  setRecordFlag, water, highScore, setHighScore
} from './state.js';
import { generateLevel } from './levelGenerator.js';
import { saveHighScore } from '../core/storage.js';

export function startNewRun(skipTitle = true) {
  setScore(0); setCameraY(0); setBathAnimTimer(0); setWrongDirectionShake(0); setHasStartedClimbing(false);
  setGameState(skipTitle ? STATE.PLAYING : STATE.TITLE);
  water.y = BEACH_Y + 26; water.duckX = 410; water.duckDir = -1;
  Object.assign(cat, { col: 0, level: 0, x: COL_X[0] + 36, y: BEACH_Y - cat.h, dir: 'right', isJumping: false, jumpProgress: 0, squashTimer: 0, slowTimer: 0, stunImmunity: 0 });
  levelMap.clear(); setEnemies([]); setParticles([]); setFloatingTexts([]); setRecordFlag(null);
  for (let l = 1; l <= Math.max(20, highScore + 8); l++) generateLevel(l);
}

export function togglePause() {
  audio.playClick();
  if (gameState === STATE.PLAYING) setGameState(STATE.PAUSED);
  else if (gameState === STATE.PAUSED) setGameState(STATE.PLAYING);
}

export function triggerDirectionalJump(targetCol) {
  if (gameState === STATE.TITLE || gameState === STATE.GAMEOVER) { audio.init(); audio.playClick(); startNewRun(true); return; }
  if (gameState === STATE.PAUSED) { audio.playClick(); setGameState(STATE.PLAYING); return; }
  if (gameState === STATE.BATH_ANIM || cat.isJumping || cat.slowTimer > 0) return;

  const nextLevel = cat.level + 1;
  generateLevel(nextLevel + 12);
  const nextLvlData = levelMap.get(nextLevel);
  if (!nextLvlData) return;

  if (!nextLvlData.plats.some(p => p.col === targetCol)) {
    cat.dir = targetCol === 0 ? 'left' : 'right';
    setWrongDirectionShake(10);
    return;
  }

  setHasStartedClimbing(true);
  Object.assign(cat, {
    isJumping: true, jumpProgress: 0, squashTimer: 0, startX: cat.x, startY: cat.y,
    targetCol, targetLevel: nextLevel, targetX: COL_X[targetCol] + 36, targetY: BEACH_Y - nextLevel * STEP_Y - cat.h,
    dir: targetCol === 0 ? 'left' : 'right'
  });
  audio.playJump();
}

export function initInput() {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (gameState === STATE.TITLE && ['Space', 'Enter', 'ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(e.code)) {
      audio.init(); audio.playClick(); startNewRun(true); return;
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') triggerDirectionalJump(0);
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') triggerDirectionalJump(1);
    else if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    else if ((e.code === 'Space' || e.code === 'Enter') && (gameState === STATE.GAMEOVER || gameState === STATE.PAUSED)) {
      audio.init(); audio.playClick();
      if (gameState === STATE.GAMEOVER) startNewRun(true); else setGameState(STATE.PLAYING);
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const pt = { x: ((e.clientX - r.left) / r.width) * GAME_W, y: ((e.clientY - r.top) / r.height) * GAME_H };
    if (pt.x >= GAME_W - 58 && pt.y <= 58) { if (!audio.toggleMute()) audio.playClick(); return; }
    if (gameState === STATE.TITLE) {
      if (pt.x >= PLAY_BTN_RECT.x && pt.x <= PLAY_BTN_RECT.x + PLAY_BTN_RECT.w && pt.y >= PLAY_BTN_RECT.y && pt.y <= PLAY_BTN_RECT.y + PLAY_BTN_RECT.h) {
        audio.init(); audio.playClick(); startNewRun(true);
      }
      return;
    }
    if (pt.x >= GAME_W - 104 && pt.x < GAME_W - 58 && pt.y <= 58) { togglePause(); return; }
    if (gameState === STATE.GAMEOVER) {
      if ((pt.x >= RESTART_BTN_RECT.x && pt.x <= RESTART_BTN_RECT.x + RESTART_BTN_RECT.w && pt.y >= RESTART_BTN_RECT.y && pt.y <= RESTART_BTN_RECT.y + RESTART_BTN_RECT.h) || pt.y > 720) {
        audio.init(); audio.playClick(); startNewRun(true);
      }
      return;
    }
    if (gameState === STATE.PAUSED) { audio.playClick(); setGameState(STATE.PLAYING); return; }
    triggerDirectionalJump(pt.x < GAME_W / 2 ? 0 : 1);
  });
}

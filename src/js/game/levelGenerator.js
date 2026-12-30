import { STEP_Y, PLAT_W, PLAT_H, COL_X, BEACH_Y, TOTAL_BIOME_LEVELS, ENEMY_TYPES } from '../core/constants.js';
import { levelMap, enemies, highScore, recordFlag, setRecordFlag } from './state.js';

export function getBiomeByLevel(lvl) {
  if (lvl >= TOTAL_BIOME_LEVELS) return 5;
  return Math.floor(lvl / 70);
}

export function generateLevel(lvl) {
  if (levelMap.has(lvl)) return;
  const biome = getBiomeByLevel(lvl);
  const platBiome = biome === 5 ? Math.floor(Math.random() * 5) : biome;
  const y = BEACH_Y - lvl * STEP_Y;
  const plats = [];
  let hasBothPlats = false;

  if (lvl <= 5) {
    const col = (lvl === 1 || lvl === 3) ? 1 : 0;
    plats.push({ col, x: COL_X[col], y, w: PLAT_W, h: PLAT_H, biome: platBiome });
  } else {
    hasBothPlats = (lvl % 5 === 0) ? (Math.random() < 0.52) : (Math.random() < 0.11);
    if (hasBothPlats) {
      plats.push({ col: 0, x: COL_X[0], y, w: PLAT_W, h: PLAT_H, biome: platBiome });
      plats.push({ col: 1, x: COL_X[1], y, w: PLAT_W, h: PLAT_H, biome: platBiome });
    } else {
      const col = Math.random() < 0.5 ? 0 : 1;
      plats.push({ col, x: COL_X[col], y, w: PLAT_W, h: PLAT_H, biome: platBiome });
    }
  }

  if (highScore > 0 && lvl === highScore && !recordFlag) {
    setRecordFlag({ lvl, col: plats[0].col, x: plats[0].x + Math.floor(PLAT_W / 2) - 10, y: y - 28, collected: false });
  }

  levelMap.set(lvl, { lvl, y, biome, plats, hasBothPlats });

  if (lvl >= 6 && hasBothPlats && Math.random() < 0.85) {
    const eType = (lvl >= TOTAL_BIOME_LEVELS) ? ENEMY_TYPES[Math.floor(Math.random() * ENEMY_TYPES.length)] : ENEMY_TYPES[biome];

    if (eType === 'crab' || eType === 'frog' || eType === 'raccoon') {
      const startCol = Math.random() < 0.5 ? 0 : 1;
      const startX = COL_X[startCol] + Math.floor(PLAT_W / 2) - 25;
      const baseY = y - 26;
      enemies.push({
        type: eType, lvl, col: startCol, x: startX, y: baseY, baseY, w: 50, h: 26,
        dir: startCol === 0 ? 'right' : 'left', jumpState: 'wait', jumpTimer: 36 + Math.floor(Math.random() * 18),
        jumpProg: 0, jumpDur: eType === 'frog' ? 26 : 30, fromX: startX, toX: startX, alive: true, poofAnim: 0
      });
    } else {
      const startFromLeft = Math.random() < 0.5;
      const minX = COL_X[0] + Math.floor(PLAT_W / 2) - 25, maxX = COL_X[1] + Math.floor(PLAT_W / 2) - 25;
      const speedMult = eType === 'parrot' ? 1.5 : 1.15;
      enemies.push({
        type: eType, lvl, x: startFromLeft ? minX : maxX, baseY: y - 32, y: y - 32, w: 50, h: 28,
        minX, maxX, patrolT: startFromLeft ? 0 : Math.PI,
        patrolSpeed: (0.025 + Math.min(0.015, lvl / 14000)) * speedMult,
        dir: startFromLeft ? 'right' : 'left', phase: Math.random() * Math.PI * 2, alive: true, poofAnim: 0
      });
    }
  }
}

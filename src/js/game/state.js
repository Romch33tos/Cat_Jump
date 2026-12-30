import { GAME_W, GAME_H, COL_X, BEACH_Y, STATE } from '../core/constants.js';
import { loadHighScore } from '../core/storage.js';

export const canvas = document.getElementById('gameCanvas');
export const ctx = canvas.getContext('2d');

canvas.width = GAME_W;
canvas.height = GAME_H;
ctx.imageSmoothingEnabled = true;

export let gameState = STATE.TITLE;
export let score = 0;
export let cameraY = 0;
export let frameCount = 0;
export let bathAnimTimer = 0;
export let wrongDirectionShake = 0;
export let hasStartedClimbing = false;
export let highScore = loadHighScore();

export const cat = {
  x: COL_X[0] + 36, y: BEACH_Y - 42, w: 60, h: 42, col: 0, level: 0, dir: 'right',
  isJumping: false, jumpProgress: 0, jumpDuration: 13, startX: 0, startY: 0,
  targetX: 0, targetY: 0, targetCol: 0, targetLevel: 0, squashTimer: 0, slowTimer: 0, stunImmunity: 0, splashX: 0
};

export const water = { y: BEACH_Y + 26, duckX: 410, duckDir: -1 };

export let levelMap = new Map();
export let enemies = [];
export let particles = [];
export let floatingTexts = [];
export let recordFlag = null;

export const clouds = [
  { x: 220, y: 72, w: 96, s: 0.14 },
  { x: 245, y: 420, w: 116, s: 0.1 },
  { x: 64, y: 630, w: 84, s: 0.16 }
];

export const stars = Array.from({ length: 70 }, () => ({
  x: Math.random() * GAME_W, y: Math.random() * GAME_H,
  r: Math.random() > 0.65 ? 2.8 : 1.8, p: Math.random() * 20
}));

export const soapBubbles = Array.from({ length: 16 }, () => ({
  x: 40 + Math.random() * (GAME_W - 80), y: Math.random() * GAME_H,
  r: 5 + Math.random() * 9, s: 0.45 + Math.random() * 0.55, p: Math.random() * 6
}));

export function setGameState(v) { gameState = v; }
export function setScore(v) { score = v; }
export function setCameraY(v) { cameraY = v; }
export function incrementFrame() { frameCount++; }
export function setBathAnimTimer(v) { bathAnimTimer = v; }
export function decrementBathAnimTimer() { return --bathAnimTimer; }
export function setWrongDirectionShake(v) { wrongDirectionShake = v; }
export function decrementWrongDirectionShake() { if (wrongDirectionShake > 0) wrongDirectionShake--; }
export function setHasStartedClimbing(v) { hasStartedClimbing = v; }
export function setHighScore(v) { highScore = v; }
export function setLevelMap(v) { levelMap = v; }
export function setEnemies(v) { enemies = v; }
export function setParticles(v) { particles = v; }
export function setFloatingTexts(v) { floatingTexts = v; }
export function setRecordFlag(v) { recordFlag = v; }

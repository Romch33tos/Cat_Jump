import { STORAGE_KEY } from './constants.js';

export function loadHighScore() {
  try { return parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10) || 0; } catch { return 0; }
}

export function saveHighScore(value) {
  try { localStorage.setItem(STORAGE_KEY, String(value)); } catch {}
}

export function persistHighScoreOnLeave(getScore) {
  const persist = () => {
    const v = getScore();
    if (v > 0) saveHighScore(v);
  };
  window.addEventListener('beforeunload', persist);
  window.addEventListener('pagehide', persist);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persist();
  });
}

export const GAME_W = 540;
export const GAME_H = 960;
export const STEP_Y = 144;
export const PLAT_W = 132;
export const PLAT_H = 26;
export const COL_X = [80, 328];
export const BEACH_Y = GAME_H - 156;
export const TOTAL_BIOME_LEVELS = 350;

export const STATE = {
  TITLE: 'TITLE',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  BATH_ANIM: 'BATH_ANIM',
  GAMEOVER: 'GAMEOVER'
};

export const STORAGE_KEY = 'cozy_cat_jump_hi_v6';

export const BIOME_GRAD = [
  ['#bce3ff', '#e8f6ff'],
  ['#f7dec8', '#fff4e6'],
  ['#a8decb', '#daf5ec'],
  ['#2b2754', '#4e4887'],
  ['#c494e3', '#ebd0fc'],
  ['#2c2459', '#6b4c9a']
];

export const ENEMY_TYPES = ['crab', 'parrot', 'frog', 'raccoon', 'ufo'];

export const BONK_PHRASES = ['Ой!', 'Ай!', 'Больно!', 'Мяу, щекотно!', 'Ой-ой-ой!', 'Осторожно!'];
export const BATH_PHRASES = ['Иди купайся!', 'Водичка тёплая!', 'Плюх в пенку!', 'С лёгким паром!', 'Бульк в ванну!', 'Там уточки ждут!'];

export const PLAY_BTN_RECT = { x: GAME_W / 2 - 125, y: 655, w: 250, h: 66 };
export const RESTART_BTN_RECT = { x: GAME_W / 2 - 135, y: 745, w: 270, h: 64 };

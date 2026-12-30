import { GAME_W, PLAY_BTN_RECT } from '../core/constants.js';
import { ctx, frameCount, highScore } from '../game/state.js';
import { roundRect } from '../core/utils.js';
import { drawCuteCat } from '../entities/cat.js';
import { drawCuteDuck } from '../entities/duck.js';

export function drawTitleOverlay() {
  const out = '#332c3d';
  ctx.save();
  ctx.fillStyle = 'rgba(255,253,247,0.96)'; ctx.strokeStyle = out; ctx.lineWidth = 3;
  roundRect(38, 86, GAME_W - 76, 666, 28); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#fff3bf'; ctx.strokeStyle = '#f0ad26'; ctx.lineWidth = 2;
  roundRect(GAME_W / 2 - 115, 108, 230, 36, 18); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#8a5a00'; ctx.font = '800 17px "Quicksand", sans-serif';
  ctx.fillText(`★ ЛУЧШИЙ РЕКОРД: ${highScore} ★`, GAME_W / 2, 132);

  ctx.fillStyle = out; ctx.font = '900 32px "Quicksand", sans-serif';
  ctx.fillText('КОТИК И БАННЫЙ ДЕНЬ', GAME_W / 2, 188);

  drawCuteCat(GAME_W / 2 - 30, 212, 'right', 'stand', frameCount, 1.15, 1.15, false);
  drawCuteDuck(GAME_W / 2 + 52, 230, 'left', frameCount);

  ctx.fillStyle = '#4a4359'; ctx.font = '600 16px "Quicksand", sans-serif';
  [
    'Сегодня в лесу большой банный день!',
    'Тёплая водичка с пушистой пеной и уточками',
    'собирает всех друзей на весёлое купание —',
    'крабики, лягушата и енотики уже плещутся там!',
    'Но наш котик ужасно не хочет мочить лапки',
    'и пытается спрятаться повыше на ветках.',
    'Помоги ему продержаться как можно дольше!'
  ].forEach((line, i) => ctx.fillText(line, GAME_W / 2, 294 + i * 25));

  ctx.fillStyle = '#eef7ff'; ctx.strokeStyle = '#a3d5ff'; ctx.lineWidth = 2;
  roundRect(62, 482, GAME_W - 124, 146, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2b5876'; ctx.font = '800 17px "Quicksand", sans-serif';
  ctx.fillText('КАК ПОМОЧЬ КОТИКУ:', GAME_W / 2, 512);
  ctx.fillStyle = '#3d4856'; ctx.font = '600 15px "Quicksand", sans-serif';
  ctx.fillText('• Нажимай ВЛЕВО / ВПРАВО (или по краям экрана),', GAME_W / 2, 540);
  ctx.fillText('  чтобы прыгать на следующую платформу.', GAME_W / 2, 560);
  ctx.fillText('• Прыгай на зверят сверху — они с радостью', GAME_W / 2, 588);
  ctx.fillText('  отправятся купаться в пенку первыми!', GAME_W / 2, 608);

  const pulse = 1 + Math.sin(frameCount * 0.1) * 0.022;
  ctx.translate(PLAY_BTN_RECT.x + PLAY_BTN_RECT.w / 2, PLAY_BTN_RECT.y + PLAY_BTN_RECT.h / 2); ctx.scale(pulse, pulse);
  ctx.fillStyle = '#51cf66'; ctx.strokeStyle = out; ctx.lineWidth = 3;
  roundRect(-PLAY_BTN_RECT.w / 2, -PLAY_BTN_RECT.h / 2, PLAY_BTN_RECT.w, PLAY_BTN_RECT.h, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = '900 26px "Quicksand", sans-serif'; ctx.fillText('ИГРАТЬ!', 0, 9);
  ctx.restore();
}

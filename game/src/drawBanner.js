// Shot 3's battle chrome: the red DUMP banner, the BEFORE pill, and the
// AFTER / ENEMY HULL / "−29 ×2" pills along the bottom of the fight. The banner
// sits left of the red arc's path with room to spare.
import { PALETTE, FONTS } from './tokens.js';
import { CANON } from './tokens.js';
import { drawPill } from './drawPills.js';

export function drawDumpBanner(ctx) {
  ctx.fillStyle = PALETTE.bannerRed;
  ctx.beginPath();
  ctx.roundRect(275, 148, 300, 54, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('DUMP CARGO TO LEVEL GUNS', 425, 172);
  ctx.font = `14px ${FONTS.label}`;
  ctx.fillText('HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', 425, 193);
  ctx.textAlign = 'left';
}

export function drawBeforePill(ctx) {
  drawPill(ctx, 15, 160, 243, 30, 'BEFORE — HEEL 20° · WIDE', 15);
}

export function drawAfterPills(ctx, voyage) {
  drawPill(ctx, 230, 626, 355, 32, 'AFTER DUMP — HEEL 9° · ON TARGET', 15);
  drawPill(ctx, 600, 590, 175, 32, `ENEMY HULL ${voyage.enemyHull}%`, 15);
  drawPill(ctx, 600, 662, 105, 30, '−29 ×2', 16);
}

export function drawStruckPill(ctx) {
  drawPill(ctx, 815, 708, 450, 34, `STRUCK — PRIZE +${CANON.prizeGold.toLocaleString('en-US')}g`, 18);
}

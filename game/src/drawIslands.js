// The two island ovals on the port side. The "−69" hull-loss note is drawn
// only in the battle shot (it belongs to the struck outcome, not the sail).
import { PALETTE, FONTS } from './tokens.js';

function islandOval(ctx, left, top, width, height) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.ellipse(left + width / 2, top + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30, 42, 38, 0.6)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  for (const dotX of [left + 45, left + 90, left + 135]) {
    ctx.beginPath();
    ctx.arc(dotX, top + height / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawIslands(ctx, showHullLoss = false) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('MARROW CAY', 15, 214);
  islandOval(ctx, 18, 232, 174, 30);
  islandOval(ctx, 18, 612, 174, 30);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillText('COPPERLAW REACH', 15, 668);
  if (showHullLoss) {
    ctx.fillStyle = PALETTE.redArc;
    ctx.font = `bold 20px ${FONTS.label}`;
    ctx.fillText('−69', 58, 330);
  }
}

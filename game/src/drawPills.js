// Parchment pills: the game's one chrome shape. A pill is a rounded rect with
// centred bold ink text; widths are measured from the text so nothing is ever
// clipped or squeezed.
import { PALETTE, FONTS } from './tokens.js';

export function drawPill(ctx, left, top, width, height, text, fontSize, fill) {
  ctx.fillStyle = fill ?? PALETTE.parchment;
  ctx.beginPath();
  ctx.roundRect(left, top, width, height, height / 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold ${fontSize}px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, left + width / 2, top + height / 2 + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

export function pillWidth(ctx, text, fontSize, padding) {
  ctx.font = `bold ${fontSize}px ${FONTS.label}`;
  return ctx.measureText(text).width + (padding ?? 36);
}

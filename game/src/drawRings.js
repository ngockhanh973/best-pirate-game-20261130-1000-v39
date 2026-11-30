// The target rings, the red X mark, and the "−29" fall-of-shot note. The X sits
// 268px from the rings' centre and the red arc reaches it from the left, so no
// arc pixel stands between the X and the rings.
import { PALETTE, FONTS } from './tokens.js';
import { STAGE } from './drawLayout.js';

export function drawRings(ctx) {
  const center = STAGE.ringsCenter;
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 2;
  for (const radius of STAGE.ringsRadii) {
    ctx.beginPath();
    ctx.arc(center.px, center.py, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.redArc;
  ctx.beginPath();
  ctx.arc(center.px, center.py, 6, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTargetCross(ctx) {
  const cross = STAGE.targetCross;
  ctx.strokeStyle = PALETTE.redArc;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cross.px, cross.py, cross.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cross.px - 7, cross.py - 7);
  ctx.lineTo(cross.px + 7, cross.py + 7);
  ctx.moveTo(cross.px + 7, cross.py - 7);
  ctx.lineTo(cross.px - 7, cross.py + 7);
  ctx.stroke();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('GULLREST', cross.px - 45, cross.py + 6);
  ctx.textAlign = 'left';
}

export function drawFallOfShot(ctx) {
  ctx.fillStyle = PALETTE.redArc;
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('−29', STAGE.ringsCenter.px - 8, STAGE.ringsCenter.py + 104);
  ctx.textAlign = 'left';
}

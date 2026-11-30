// The compass: gold ring, dark face, a two-colour needle that points at the
// true wind bearing — NW in shot 1, W in shot 3. Letters sit outside the ring.
import { PALETTE, FONTS } from './tokens.js';

function needleTip(center, radius, bearingDegrees) {
  const angle = ((bearingDegrees - 90) * Math.PI) / 180;
  return { px: center.px + radius * Math.cos(angle), py: center.py + radius * Math.sin(angle) };
}

export function drawCompass(ctx, center, bearingDegrees) {
  ctx.fillStyle = PALETTE.compassFace;
  ctx.beginPath();
  ctx.arc(center.px, center.py, center.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.compassGold;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242, 227, 194, 0.5)';
  ctx.lineWidth = 1;
  for (let tick = 0; tick < 8; tick++) {
    const angle = (tick * Math.PI) / 4;
    const inner = center.radius - 8;
    ctx.beginPath();
    ctx.moveTo(center.px + inner * Math.cos(angle), center.py + inner * Math.sin(angle));
    ctx.lineTo(center.px + (center.radius - 3) * Math.cos(angle), center.py + (center.radius - 3) * Math.sin(angle));
    ctx.stroke();
  }
  const tip = needleTip(center, center.radius - 10, bearingDegrees);
  const tail = needleTip(center, center.radius - 10, bearingDegrees + 180);
  const side = needleTip(center, 8, bearingDegrees + 90);
  const sideBack = needleTip(center, 8, bearingDegrees - 90);
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.moveTo(tip.px, tip.py);
  ctx.lineTo(side.px, side.py);
  ctx.lineTo(sideBack.px, sideBack.py);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.redArc;
  ctx.beginPath();
  ctx.moveTo(tail.px, tail.py);
  ctx.lineTo(side.px, side.py);
  ctx.lineTo(sideBack.px, sideBack.py);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.cannonGold;
  ctx.beginPath();
  ctx.arc(center.px, center.py, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 18px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('N', center.px, center.py - center.radius - 8);
  ctx.fillText('S', center.px, center.py + center.radius + 22);
  ctx.fillText('E', center.px + center.radius + 16, center.py + 6);
  ctx.fillText('W', center.px - center.radius - 16, center.py + 6);
}

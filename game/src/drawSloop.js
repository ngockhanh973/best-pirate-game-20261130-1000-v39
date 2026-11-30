// The enemy sloop: two red triangular sails — dark red to port, bright red to
// starboard, split by the mast — heeled by the same heel as our ship. The label
// is drawn level outside the rotation. v39: the label ends well short of the
// compass ring (see drawLayout STAGE — compass moved right, ring starts x 1052,
// label ends x ~1028).
import { PALETTE, ENEMY_NAME, FONTS } from './tokens.js';

export function drawSloop(ctx, centerX, centerY, heelDegrees, scale, labelY, labelSize) {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((-heelDegrees * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.sloopDark;
  ctx.beginPath();
  ctx.moveTo(-78, 0);
  ctx.lineTo(0, -150);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.sloopBright;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(78, -8);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -152);
  ctx.lineTo(0, 2);
  ctx.stroke();
  const hullGradient = ctx.createLinearGradient(0, 0, 0, 16);
  hullGradient.addColorStop(0, '#3A2418');
  hullGradient.addColorStop(1, '#1E120A');
  ctx.fillStyle = hullGradient;
  ctx.beginPath();
  ctx.moveTo(-84, 0);
  ctx.lineTo(84, 0);
  ctx.lineTo(70, 14);
  ctx.quadraticCurveTo(0, 20, -70, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold ${labelSize}px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(ENEMY_NAME, centerX, labelY);
}

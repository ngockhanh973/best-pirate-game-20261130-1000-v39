// Our ship: three billowing rectangular sails, a thick hull with eight cannon,
// lit cabin windows, and a red pennant. The whole ship rotates by -heel so the
// deck rises to starboard exactly as far as the heel says. The label is drawn
// level, outside the rotation, so it always reads straight.
import { PALETTE, SHIP_NAME, FONTS } from './tokens.js';

const SAILS = [
  { mastX: -120, top: -152, width: 92 },
  { mastX: 0, top: -187, width: 98 },
  { mastX: 120, top: -167, width: 92 },
];

export function drawShip(ctx, centerX, centerY, heelDegrees, scale) {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((-heelDegrees * Math.PI) / 180);
  ctx.scale(scale, scale);

  const sailGradient = ctx.createLinearGradient(0, -190, 0, 0);
  sailGradient.addColorStop(0, PALETTE.sailCream);
  sailGradient.addColorStop(1, PALETTE.sailShade);
  for (const sail of SAILS) {
    const left = sail.mastX - sail.width / 2;
    const right = sail.mastX + sail.width / 2;
    ctx.fillStyle = sailGradient;
    ctx.beginPath();
    ctx.moveTo(left, 2);
    ctx.quadraticCurveTo(left - 8, (sail.top - 2) / 2, left + 6, sail.top + 14);
    ctx.quadraticCurveTo(sail.mastX, sail.top - 8, right - 6, sail.top + 14);
    ctx.quadraticCurveTo(right + 8, (sail.top - 2) / 2, right, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(74, 63, 46, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(left + 8, -60);
    ctx.quadraticCurveTo(sail.mastX, -52, right - 8, -60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(left + 8, -120);
    ctx.quadraticCurveTo(sail.mastX, -112, right - 8, -120);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.hullDark;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sail.mastX, sail.top - 6);
    ctx.lineTo(sail.mastX, 2);
    ctx.stroke();
  }

  ctx.fillStyle = PALETTE.redArc;
  ctx.beginPath();
  ctx.moveTo(0, -196);
  ctx.lineTo(26, -188);
  ctx.lineTo(0, -182);
  ctx.closePath();
  ctx.fill();

  const hullGradient = ctx.createLinearGradient(0, 0, 0, 40);
  hullGradient.addColorStop(0, PALETTE.hullBrown);
  hullGradient.addColorStop(1, PALETTE.hullDark);
  ctx.fillStyle = hullGradient;
  ctx.beginPath();
  ctx.moveTo(-195, 0);
  ctx.lineTo(186, 0);
  ctx.lineTo(202, 4);
  ctx.lineTo(180, 24);
  ctx.quadraticCurveTo(60, 40, -60, 38);
  ctx.quadraticCurveTo(-160, 36, -195, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.cannonGold;
  for (let cannon = 0; cannon < 8; cannon++) {
    const cannonX = -160 + cannon * 45;
    ctx.beginPath();
    ctx.arc(cannonX, 14, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#FFD98A';
  for (const windowX of [-60, -20, 20]) {
    ctx.fillRect(windowX, 24, 12, 8);
  }
  ctx.restore();

  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold ${Math.round(20 * scale + 6)}px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(SHIP_NAME, centerX, centerY + 70 * scale + 6);
}

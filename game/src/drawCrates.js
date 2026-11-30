// The six crates that went overboard when the cargo was dumped, and the
// WRECKBELL line that must read in full — the point v38 won and v39 keeps.
import { PALETTE, FONTS } from './tokens.js';
import { CANON } from './tokens.js';

export function drawCrates(ctx) {
  for (let crate = 0; crate < CANON.cratesOverboard; crate++) {
    const left = 195 + crate * 45;
    const top = 668;
    ctx.fillStyle = '#7A4A22';
    ctx.fillRect(left, top, 28, 28);
    ctx.strokeStyle = '#3A2418';
    ctx.lineWidth = 2;
    ctx.strokeRect(left, top, 28, 28);
    ctx.beginPath();
    ctx.moveTo(left + 3, top + 3);
    ctx.lineTo(left + 25, top + 25);
    ctx.moveTo(left + 25, top + 3);
    ctx.lineTo(left + 3, top + 25);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 22px ${FONTS.label}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WRECKBELL SOUND — 6 CRATES OVERBOARD', 95, 722);
}

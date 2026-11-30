// Shot 4 — The Tally: the voyage ledger on one big parchment panel. Every
// number here is canon arithmetic: 1,240 − 180 + 1,400 + 640 − 240 = 2,860.
// No "PROFIT 2,040g" line is ever printed.
import { PALETTE, FONTS, CANON, PICK_LINES } from './tokens.js';
import { CHART_SMALL } from './drawLayout.js';
import { drawChart } from './drawChart.js';
import { drawMiniCharts } from './drawMiniCharts.js';
import { formatGold } from './format.js';
import { drawPill } from './drawPills.js';

const LEDGER_ROWS = [
  ['START GOLD', '1,240'],
  ['PORT: CACAO', '−180'],
  ['PRIZE', '+1,400'],
  ['CARGO SOLD 18 crates', '+640'],
  ['CREW WAGES 24 hands', '−240'],
];

export function drawTally(ctx) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.roundRect(85, 10, 1110, 705, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 40px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('THE TALLY', 640, 58);
  ctx.fillStyle = PALETTE.cannonGold;
  ctx.font = `bold 30px ${FONTS.label}`;
  ctx.fillText(`GOLD ${formatGold(CANON.goldFinal)}`, 640, 100);
  drawPill(ctx, 555, 128, 170, 34, '★ NEW BEST', 17, PALETTE.pillGold);

  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.fillText('THE VOYAGE', 128, 192);
  drawChart(ctx, CHART_SMALL, 14);
  ctx.font = `17px ${FONTS.label}`;
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 128, 400);
  drawMiniCharts(ctx);
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 128, 562);

  const ledgerX = 620;
  const valueX = 1120;
  ctx.font = `bold 22px ${FONTS.label}`;
  ctx.fillText('LEDGER', ledgerX, 206);
  ctx.font = `bold 20px ${FONTS.label}`;
  LEDGER_ROWS.forEach((row, rowIndex) => {
    const rowY = 248 + rowIndex * 44;
    ctx.textAlign = 'left';
    ctx.fillText(row[0], ledgerX, rowY);
    ctx.textAlign = 'right';
    ctx.fillText(row[1], valueX, rowY);
  });
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(ledgerX, 448);
  ctx.lineTo(valueX, 448);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.font = `bold 26px ${FONTS.label}`;
  ctx.fillText('FINAL GOLD', ledgerX, 488);
  ctx.textAlign = 'right';
  ctx.fillText(formatGold(CANON.goldFinal), valueX, 488);
  ctx.textAlign = 'left';
  ctx.font = `17px ${FONTS.label}`;
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', ledgerX, 534);
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', ledgerX, 584);
  ctx.font = `17px ${FONTS.label}`;
  PICK_LINES.forEach((line, lineIndex) => {
    ctx.fillText(line, ledgerX, 618 + lineIndex * 26);
  });
  ctx.textAlign = 'left';
}

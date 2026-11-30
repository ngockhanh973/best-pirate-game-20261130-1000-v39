// CHART — 6 PORTS: the route box. Two legs from Copperlaw — north through
// Marrow and Gullrest to Saltpire, east through Wreckbell to Blacktide — so all
// six ports sit on the route and Marrow is joined, not floating. Label spots
// are fixed in drawLayout so neighbours clear each other by 40px.
import { PALETTE, FONTS } from './tokens.js';

export function drawChart(ctx, layout, labelSize) {
  const box = layout.box;
  ctx.fillStyle = '#0B2230';
  ctx.fillRect(box.px, box.py, box.width, box.height);
  ctx.strokeStyle = PALETTE.bannerRed;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.px, box.py, box.width, box.height);

  ctx.fillStyle = PALETTE.cannonGold;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', layout.title.px, layout.title.py);

  const route = layout.points;
  ctx.strokeStyle = PALETTE.cannonGold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(route.COPPERLAW.px, route.COPPERLAW.py);
  ctx.lineTo(route.MARROW.px, route.MARROW.py);
  ctx.lineTo(route.GULLREST.px, route.GULLREST.py);
  ctx.lineTo(route.SALTPIRE.px, route.SALTPIRE.py);
  ctx.moveTo(route.COPPERLAW.px, route.COPPERLAW.py);
  ctx.lineTo(route.WRECKBELL.px, route.WRECKBELL.py);
  ctx.lineTo(route.BLACKTIDE.px, route.BLACKTIDE.py);
  ctx.stroke();

  ctx.fillStyle = PALETTE.cannonGold;
  for (const portName of Object.keys(route)) {
    ctx.beginPath();
    ctx.arc(route[portName].px, route[portName].py, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold ${labelSize}px ${FONTS.label}`;
  ctx.textBaseline = 'alphabetic';
  for (const portName of Object.keys(layout.labels)) {
    const spot = layout.labels[portName];
    ctx.textAlign = spot.align;
    ctx.fillText(portName, spot.px, spot.py);
  }
  ctx.textAlign = 'left';
}

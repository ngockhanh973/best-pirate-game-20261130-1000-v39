// Shot 4's two mini-charts. HEEL runs 14 → 20 → 9, WIND runs 14 → 14 → 18 —
// the middle WIND point is 14 because the wind at shot 2 was still 14. v39:
// all three WIND labels are drawn (v38 dropped the middle one), each clear of
// its box edge by at least 5px.
import { PALETTE, FONTS, CANON } from './tokens.js';

function miniBox(ctx, left, top, width, height) {
  ctx.fillStyle = '#F8F0DA';
  ctx.fillRect(left, top, width, height);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(left, top, width, height);
}

function miniSeries(ctx, box, values, minValue, maxValue, color) {
  const plotTop = box.top + 26;
  const plotBottom = box.top + box.height - 36;
  const toY = (value) => plotBottom - ((value - minValue) / (maxValue - minValue)) * (plotBottom - plotTop);
  const xs = [box.left + 32, box.left + box.width / 2, box.left + box.width - 32];
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((value, index) => {
    if (index === 0) ctx.moveTo(xs[index], toY(value));
    else ctx.lineTo(xs[index], toY(value));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  values.forEach((value, index) => {
    ctx.beginPath();
    ctx.arc(xs[index], toY(value), 5, 0, Math.PI * 2);
    ctx.fill();
  });
  return { xs, toY };
}

export function drawMiniCharts(ctx) {
  const heelBox = { left: 128, top: 420, width: 177, height: 112 };
  miniBox(ctx, heelBox.left, heelBox.top, heelBox.width, heelBox.height);
  ctx.fillStyle = PALETTE.heelRed;
  ctx.font = `bold 13px ${FONTS.label}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('HEEL °', heelBox.left + 8, heelBox.top + 18);
  const heel = miniSeries(ctx, heelBox, CANON.heelSeries, 9, 20, PALETTE.heelRed);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 14px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('14', heel.xs[0], heelBox.top + heelBox.height - 16);
  ctx.fillText('20', heel.xs[1], heel.toY(20) + 44);
  ctx.textAlign = 'left';
  ctx.fillText('9', heel.xs[2] + 10, heel.toY(9) + 4);

  const windBox = { left: 325, top: 420, width: 170, height: 112 };
  miniBox(ctx, windBox.left, windBox.top, windBox.width, windBox.height);
  ctx.fillStyle = PALETTE.tealLine;
  ctx.font = `bold 13px ${FONTS.label}`;
  ctx.textAlign = 'left';
  ctx.fillText('WIND kt', windBox.left + 8, windBox.top + 18);
  const wind = miniSeries(ctx, windBox, CANON.windSeries, 14, 18, PALETTE.tealLine);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 14px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('14', wind.xs[0], windBox.top + windBox.height - 14);
  ctx.fillText('14', wind.xs[1], windBox.top + windBox.height - 14);
  ctx.fillText('18', wind.xs[2], windBox.top + windBox.height - 14);
  ctx.textAlign = 'left';
}

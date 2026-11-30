// The stern wake: three foam strokes and a scatter of bubbles trailing the hull.
import { PALETTE } from './tokens.js';

export function drawWake(ctx) {
  ctx.strokeStyle = PALETTE.wakeFoam;
  ctx.lineWidth = 2;
  const strokes = [
    [12, 548, 78, 544],
    [18, 558, 92, 556],
    [30, 566, 70, 565],
  ];
  for (const stroke of strokes) {
    ctx.beginPath();
    ctx.moveTo(stroke[0], stroke[1]);
    ctx.lineTo(stroke[2], stroke[3]);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.wakeFoam;
  for (const bubble of [[100, 552, 2], [112, 560, 2], [96, 566, 1]]) {
    ctx.beginPath();
    ctx.arc(bubble[0], bubble[1], bubble[2], 0, Math.PI * 2);
    ctx.fill();
  }
}

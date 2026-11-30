// The moon: a pale disc with round craters only — never a triangle, never a
// play button. Five craters of different sizes, all circles.
import { PALETTE } from './tokens.js';
import { STAGE } from './drawLayout.js';

const CRATERS = [
  { dx: -16, dy: -12, radius: 8 },
  { dx: 10, dy: -18, radius: 6 },
  { dx: 18, dy: 8, radius: 9 },
  { dx: -6, dy: 14, radius: 5 },
  { dx: -22, dy: 16, radius: 4 },
];

export function drawMoon(ctx, moonX, moonY, moonRadius) {
  const px = moonX ?? STAGE.moon.px;
  const py = moonY ?? STAGE.moon.py;
  const radius = moonRadius ?? STAGE.moon.radius;
  ctx.fillStyle = PALETTE.moonFace;
  ctx.beginPath();
  ctx.arc(px, py, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 203, 168, 0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.moonCrater;
  for (const crater of CRATERS) {
    ctx.beginPath();
    ctx.arc(px + crater.dx, py + crater.dy, crater.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

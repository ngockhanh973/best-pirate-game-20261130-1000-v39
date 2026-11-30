// A fixed star field for the dusk sky. Deterministic positions (no random at
// draw time) so every screenshot renders identically.
const STAR_FIELD = [
  [30, 18, 2], [90, 42, 1], [150, 14, 2], [210, 52, 1], [260, 22, 2],
  [330, 38, 1], [390, 16, 2], [450, 48, 1], [510, 20, 2], [660, 30, 1],
  [720, 55, 2], [780, 18, 1], [840, 44, 2], [900, 20, 1], [960, 50, 2],
  [1020, 16, 1], [1080, 40, 2], [1150, 22, 1], [1210, 48, 2], [1255, 16, 1],
  [60, 70, 1], [180, 76, 1], [300, 68, 2], [420, 78, 1], [700, 72, 1],
  [860, 74, 1], [980, 70, 2], [1120, 76, 1], [1240, 70, 1], [540, 12, 1],
];

export function drawStars(ctx) {
  ctx.fillStyle = 'rgba(242, 233, 207, 0.9)';
  for (const star of STAR_FIELD) {
    const [starX, starY, starR] = star;
    ctx.beginPath();
    ctx.arc(starX, starY, starR, 0, Math.PI * 2);
    ctx.fill();
  }
}

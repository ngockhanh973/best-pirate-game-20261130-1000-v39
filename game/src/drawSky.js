// Sky, sea and horizon: the back layer. Violet dusk melts into an ember line,
// then deep teal-fog water ruled with a faint chart grid. Two soft fog banks
// drift low over the water so the scene has air in it, not flat colour.
import { PALETTE } from './tokens.js';
import { STAGE } from './drawLayout.js';

export function drawSkyAndSea(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, STAGE.skyBottom);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.7, PALETTE.skyMid);
  sky.addColorStop(1, '#5C2E4E');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, STAGE.width, STAGE.skyBottom);

  const sea = ctx.createLinearGradient(0, STAGE.skyBottom, 0, STAGE.height);
  sea.addColorStop(0, PALETTE.seaMist);
  sea.addColorStop(0.35, PALETTE.seaDeep);
  sea.addColorStop(1, '#081E27');
  ctx.fillStyle = sea;
  ctx.fillRect(0, STAGE.skyBottom, STAGE.width, STAGE.height - STAGE.skyBottom);

  ctx.strokeStyle = PALETTE.horizonLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, STAGE.skyBottom);
  ctx.lineTo(STAGE.width, STAGE.skyBottom);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.gridLine;
  ctx.lineWidth = 1;
  for (let gridX = 40; gridX < STAGE.width; gridX += 80) {
    ctx.beginPath();
    ctx.moveTo(gridX, STAGE.skyBottom);
    ctx.lineTo(gridX, STAGE.height);
    ctx.stroke();
  }
  for (let gridY = STAGE.skyBottom + 60; gridY < STAGE.height; gridY += 80) {
    ctx.beginPath();
    ctx.moveTo(0, gridY);
    ctx.lineTo(STAGE.width, gridY);
    ctx.stroke();
  }

  ctx.fillStyle = PALETTE.fogBank;
  ctx.beginPath();
  ctx.ellipse(220, 700, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(1050, 730, 300, 24, 0, 0, Math.PI * 2);
  ctx.fill();
}

// The two helm panels and the footer. All numbers come from the voyage state
// — the panel is the state, printed. The HULL bar sits a full line above the
// crew line so the two rows never touch.
import { PALETTE, IDENTITY, FONTS } from './tokens.js';
import { CANON } from './tokens.js';
import { STAGE } from './drawLayout.js';
import { formatGold, formatKnots } from './format.js';

function panelBox(ctx, left, top, width, height) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.roundRect(left, top, width, height, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawHelmPanel(ctx, voyage) {
  const panel = STAGE.helmPanel;
  panelBox(ctx, panel.px, panel.py, panel.width, panel.height);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 26px ${FONTS.label}`;
  ctx.fillText(IDENTITY, panel.px + 14, panel.py + 32);
  ctx.font = `bold 26px ${FONTS.label}`;
  ctx.fillText(`GOLD ${formatGold(voyage.gold)}`, panel.px + 14, panel.py + 64);
  ctx.font = `bold 18px ${FONTS.label}`;
  ctx.fillText(`HULL ${voyage.hull}%`, panel.px + 14, panel.py + 96);
  const barLeft = panel.px + 118;
  const barTop = panel.py + 82;
  const barWidth = 205;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(barLeft, barTop, barWidth, 14);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1;
  ctx.strokeRect(barLeft, barTop, barWidth, 14);
  ctx.fillStyle = voyage.hull < 50 ? PALETTE.barHurt : PALETTE.barFill;
  ctx.fillRect(barLeft + 1, barTop + 1, (barWidth - 2) * (voyage.hull / 100), 12);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.fillText(
    `CREW ${voyage.crew} · CACAO ${voyage.cacao} · POWDER ${voyage.powder}`,
    panel.px + 14,
    panel.py + 128,
  );
}

export function drawWindPanel(ctx, voyage) {
  const panel = STAGE.windPanel;
  panelBox(ctx, panel.px, panel.py, panel.width, panel.height);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 20px ${FONTS.label}`;
  ctx.fillText(`HEEL ${voyage.heel}°`, panel.px + 16, panel.py + 28);
  ctx.fillText(`SPEED ${formatKnots(voyage.speed)} kn`, panel.px + 16, panel.py + 54);
  ctx.fillText(`WIND ${voyage.wind} kt`, panel.px + 16, panel.py + 80);
  ctx.font = `15px ${FONTS.label}`;
  ctx.fillText(
    `Reload ${voyage.reload.toFixed(1)}s · Kills ${voyage.kills} · Ports ${voyage.ports}`,
    panel.px + 16,
    panel.py + 102,
  );
}

export function drawFooter(ctx, voyage, showHint) {
  if (showHint !== false) {
    ctx.fillStyle = 'rgba(242, 227, 194, 0.75)';
    ctx.font = `14px ${FONTS.label}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', 20, 742);
  }
  const top = STAGE.footerY;
  const height = STAGE.footerHeight;
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.roundRect(20, top, 430, height, height / 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.fillText(`CHART OF THE SIX PORTS — ${IDENTITY}`, 34, top + 23);
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.roundRect(465, top, 415, height, height / 2);
  ctx.fill();
  ctx.stroke();
  const ballast = voyage.ballastPct;
  const label = `BALLAST ${voyage.ballastTons}t / 120t · HEEL ${voyage.heel}°`;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(label, 479, top + 23);
  const barLeft = 745;
  const barTop = top + 10;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(barLeft, barTop, 55, 14);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1;
  ctx.strokeRect(barLeft, barTop, 55, 14);
  ctx.fillStyle = PALETTE.pillGold;
  ctx.fillRect(barLeft + 1, barTop + 1, 53 * (ballast / 100), 12);
  ctx.fillStyle = PALETTE.pillGold;
  ctx.font = `bold 17px ${FONTS.label}`;
  ctx.fillText(`${ballast}%`, 808, top + 23);
}

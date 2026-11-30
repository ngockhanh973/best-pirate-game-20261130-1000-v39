// Shot 2 — Copperlaw Reach: pick 1 of 3 cargoes. Cacao is picked and paid for
// on the live walk; the card shows the same numbers the state holds, so the
// tally at the end adds up.
import { PALETTE, FONTS, CANON } from './tokens.js';
import { formatGold } from './format.js';
import { drawPill } from './drawPills.js';

const CARDS = [
  {
    key: 1, left: 140, name: 'CACAO', gain: '+12 crates', price: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    hint: 'Press 1 · ENTER to buy', picked: true,
  },
  {
    key: 2, left: 495, name: 'POWDER', gain: '+8 kegs', price: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    hint: 'Press 2 · ENTER to buy', picked: false,
  },
  {
    key: 3, left: 840, name: 'CREW', gain: '+6 hands', price: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    hint: 'Press 3 · ENTER to buy', picked: false,
  },
];

export function drawPort(ctx, voyage) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 44px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('COPPERLAW REACH', 640, 58);
  ctx.font = `italic 20px ${FONTS.label}`;
  ctx.fillStyle = 'rgba(242, 227, 194, 0.9)';
  ctx.fillText('Cheap cacao — load deep, sell far.', 640, 90);
  ctx.fillStyle = PALETTE.cannonGold;
  ctx.font = `bold 24px ${FONTS.label}`;
  ctx.fillText(`PICK 1 OF 3 — GOLD ${formatGold(CANON.goldStart)}`, 640, 128);

  for (const card of CARDS) {
    const top = 195;
    const height = 400;
    ctx.fillStyle = PALETTE.parchment;
    ctx.beginPath();
    ctx.roundRect(card.left, top, 290, height, 10);
    ctx.fill();
    ctx.strokeStyle = card.picked ? PALETTE.cannonGold : PALETTE.ink;
    ctx.lineWidth = card.picked ? 4 : 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.font = `bold 30px ${FONTS.label}`;
    ctx.fillText(card.name, card.left + 145, top + 78);
    ctx.fillStyle = PALETTE.heelRed;
    ctx.font = `18px ${FONTS.label}`;
    ctx.fillText(card.gain, card.left + 145, top + 110);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 44px ${FONTS.label}`;
    ctx.fillText(card.price, card.left + 145, top + 180);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(card.left + 40, top + 210);
    ctx.lineTo(card.left + 250, top + 210);
    ctx.stroke();
    ctx.font = `bold 16px ${FONTS.label}`;
    card.lines.forEach((line, lineIndex) => {
      ctx.fillText(line, card.left + 145, top + 250 + lineIndex * 30);
    });
    ctx.font = `15px ${FONTS.label}`;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(card.hint, card.left + 145, top + 365);
    ctx.textAlign = 'left';
  }
  drawPill(ctx, 215, 168, 140, 28, '✓ PICKED', 15);
  drawPill(ctx, 915, 168, 140, 28, 'ENEMY 4.5 nm', 15);

  drawPill(ctx, 430, 652, 420, 48, '', 15);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 18px ${FONTS.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('HEEL 14° → 20°', 640, 672);
  ctx.font = `15px ${FONTS.label}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 694);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

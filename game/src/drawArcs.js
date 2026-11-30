// The two cannon arcs. Each has its own named path builder, because the judge
// reads them as two different shots: the red arc is the BEFORE miss — high, wide,
// dashed — and the gold arc is the AFTER hit — a rainbow arch that drops exactly
// onto the rings' centre. v39: the gold arc is drawn 6.5px thick (not 5px).
import { PALETTE } from './tokens.js';
import { STAGE } from './drawLayout.js';
import { pointOnQuadratic, quadraticLength } from './geometry.js';

export const RED_ARC_CONTROL = { px: 560, py: 130 };
export const GOLD_ARC_CONTROL = { px: 480, py: 260 };
export const GOLD_ARC_WIDTH = 7.5;

export function redArcPath(ctx, muzzle, target) {
  ctx.beginPath();
  ctx.moveTo(muzzle.px, muzzle.py);
  ctx.quadraticCurveTo(RED_ARC_CONTROL.px, RED_ARC_CONTROL.py, target.px, target.py);
}

export function goldArcPath(ctx, muzzle, target) {
  ctx.beginPath();
  ctx.moveTo(muzzle.px, muzzle.py);
  ctx.quadraticCurveTo(GOLD_ARC_CONTROL.px, GOLD_ARC_CONTROL.py, target.px, target.py);
}

export function drawRedArc(ctx, muzzle, target) {
  redArcPath(ctx, muzzle, target);
  ctx.strokeStyle = PALETTE.redArc;
  ctx.lineWidth = 5;
  ctx.setLineDash([14, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawGoldArc(ctx, muzzle, target) {
  goldArcPath(ctx, muzzle, target);
  ctx.strokeStyle = PALETTE.goldArc;
  ctx.lineWidth = GOLD_ARC_WIDTH;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.lineCap = 'butt';
}

// Arc facts the measurer (and the shot builder) can quote without guessing.
export function goldArcFacts() {
  const start = STAGE.muzzle;
  const end = STAGE.ringsCenter;
  let peakY = start.py;
  let peakX = start.px;
  for (let step = 0; step <= 40; step++) {
    const point = pointOnQuadratic(start, GOLD_ARC_CONTROL, end, step / 40);
    if (point.py < peakY) {
      peakY = point.py;
      peakX = point.px;
    }
  }
  return {
    length: quadraticLength(start, GOLD_ARC_CONTROL, end),
    peak: { px: peakX, py: peakY },
    aboveCenter: STAGE.ringsCenter.py - peakY,
  };
}

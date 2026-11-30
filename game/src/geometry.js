// Small geometry helpers shared by the draw modules. Angles in degrees,
// points as { px, py }. Nothing here knows about pirates.
export function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function rotatePoint(point, degrees) {
  const angle = toRadians(degrees);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { px: point.px * cos - point.py * sin, py: point.px * sin + point.py * cos };
}

export function distanceBetween(first, second) {
  const dx = first.px - second.px;
  const dy = first.py - second.py;
  return Math.sqrt(dx * dx + dy * dy);
}

export function midpointOf(first, second) {
  return { px: (first.px + second.px) / 2, py: (first.py + second.py) / 2 };
}

export function pointOnQuadratic(start, control, end, ratio) {
  const inv = 1 - ratio;
  return {
    px: inv * inv * start.px + 2 * inv * ratio * control.px + ratio * ratio * end.px,
    py: inv * inv * start.py + 2 * inv * ratio * control.py + ratio * ratio * end.py,
  };
}

// Approximate length of a quadratic Bezier by sampling it.
export function quadraticLength(start, control, end) {
  let total = 0;
  let prev = start;
  for (let step = 1; step <= 40; step++) {
    const next = pointOnQuadratic(start, control, end, step / 40);
    total += distanceBetween(prev, next);
    prev = next;
  }
  return total;
}

// Number formatting for the panels: 1,240 — never a bare 1240.
export function formatGold(amount) {
  return Math.round(amount).toLocaleString('en-US');
}

export function formatSignedGold(amount) {
  const sign = amount >= 0 ? '+' : '−';
  return `${sign}${formatGold(Math.abs(amount))}`;
}

export function formatKnots(speed) {
  return speed.toFixed(1);
}

// One key press, one honest transition. Returns a short status line for the
// reader. Split out of state.js so no source file passes 130 lines.
import { CANON } from './tokens.js';
import { freshVoyage } from './state.js';

export function applyKey(voyage, key) {
  const lower = key.toLowerCase();
  if (lower === 'r') {
    const fresh = freshVoyage();
    Object.assign(voyage, fresh);
    return 'Restarted at Copperlaw Reach.';
  }
  if (voyage.phase === 'sail') {
    if (lower === 'a') {
      voyage.heel = Math.max(4, voyage.heel - 1);
      return `Helm to port — heel ${voyage.heel}°.`;
    }
    if (key === 'd') {
      voyage.heel = Math.min(24, voyage.heel + 1);
      return `Helm to starboard — heel ${voyage.heel}°.`;
    }
    if (key === 'D') {
      voyage.phase = 'port';
      return 'Sailed into Copperlaw Reach.';
    }
    if (lower === 'w') {
      voyage.speed = Math.min(12, +(voyage.speed + 0.2).toFixed(1));
      return `More sail — ${voyage.speed} kn.`;
    }
    if (lower === 's') {
      voyage.speed = Math.max(4, +(voyage.speed - 0.2).toFixed(1));
      return `Less sail — ${voyage.speed} kn.`;
    }
    return '';
  }
  if (voyage.phase === 'port') {
    if (lower === '1' || lower === '2' || lower === '3') {
      voyage.picked = Number(lower);
      return `Picked cargo ${voyage.picked}.`;
    }
    if (key === 'Enter' && voyage.picked === 1 && !voyage.bought) {
      voyage.bought = true;
      voyage.gold = CANON.goldAfterPort;
      voyage.cacao = CANON.cacaoLoaded;
      voyage.heel = CANON.heelLoaded;
      voyage.speed = CANON.speedLoaded;
      return 'Bought 12 crates of cacao for 180g.';
    }
    if (key === 'D') {
      voyage.phase = 'battle';
      return 'Sailed on — the Crimson Sloop is waiting.';
    }
    return '';
  }
  if (voyage.phase === 'battle') {
    if (lower === 'c' && !voyage.dumped) {
      voyage.dumped = true;
      voyage.crates = CANON.cratesOverboard;
      voyage.heel = CANON.heelAfterDump;
      voyage.speed = CANON.speedAfterDump;
      return 'Dumped 6 crates — heel 9°, guns level.';
    }
    if (key === ' ') {
      voyage.fired = true;
      if (voyage.dumped) {
        voyage.struck = true;
        voyage.gold = CANON.goldAfterPrize;
        voyage.hull = CANON.hullFinal;
        voyage.enemyHull = CANON.enemyHull;
        voyage.kills = CANON.killsFinal;
        voyage.ports = CANON.portsFinal;
        voyage.reload = CANON.reloadFinal;
        voyage.wind = CANON.windFinal;
        voyage.cacao = CANON.cacaoFinal;
        voyage.powder = CANON.powderFinal;
        voyage.ballastTons = CANON.ballastFinal.tons;
        voyage.ballastPct = CANON.ballastFinal.pct;
        return 'Struck! Prize +1,400g — enemy hull 42%.';
      }
      return 'Miss — the arc bends wide with heel 20°.';
    }
    if (key === 'D' && voyage.struck) {
      voyage.phase = 'tally';
      voyage.gold = CANON.goldFinal;
      return 'Counted the voyage — gold 2,860.';
    }
    return '';
  }
  if (voyage.phase === 'tally' && (lower === '1' || lower === '2' || lower === '3')) {
    voyage.picked = Number(lower);
    return `Next voyage: ${['', 'north', 'east', 'south'][voyage.picked]}.`;
  }
  return '';
}

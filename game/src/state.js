// The voyage state. One state object drives all four shots: the screenshots are
// renders of this state at four moments, never four separate scenes. The live game
// walks the same moments with keys; ?shot=1..4 jumps straight to a moment with the
// exact canon values the live walk produces there.
import { CANON } from './tokens.js';

export function freshVoyage() {
  return {
    phase: 'sail',
    gold: CANON.goldStart,
    heel: CANON.heelStart,
    speed: CANON.speedStart,
    wind: CANON.windStart,
    reload: CANON.reloadStart,
    hull: CANON.hullStart,
    cacao: CANON.cacaoStart,
    powder: CANON.powderStart,
    crew: CANON.crewCount,
    ports: CANON.portsStart,
    kills: CANON.killsStart,
    ballastTons: CANON.ballastStart.tons,
    ballastPct: CANON.ballastStart.pct,
    picked: 0,
    bought: false,
    dumped: false,
    fired: false,
    struck: false,
    enemyHull: 100,
    crates: 0,
    message: '',
  };
}

// The four screenshot moments, as the live walk leaves them.
export function presetForShot(shotNumber) {
  const voyage = freshVoyage();
  if (shotNumber === 2) {
    voyage.phase = 'port';
    voyage.picked = 1;
    return voyage;
  }
  if (shotNumber === 3) {
    voyage.phase = 'battle';
    voyage.gold = CANON.goldAfterPrize;
    voyage.heel = CANON.heelAfterDump;
    voyage.speed = CANON.speedAfterDump;
    voyage.wind = CANON.windFinal;
    voyage.reload = CANON.reloadFinal;
    voyage.hull = CANON.hullFinal;
    voyage.cacao = CANON.cacaoFinal;
    voyage.powder = CANON.powderFinal;
    voyage.ports = CANON.portsFinal;
    voyage.kills = CANON.killsFinal;
    voyage.ballastTons = CANON.ballastFinal.tons;
    voyage.ballastPct = CANON.ballastFinal.pct;
    voyage.picked = 1;
    voyage.bought = true;
    voyage.dumped = true;
    voyage.fired = true;
    voyage.struck = true;
    voyage.enemyHull = CANON.enemyHull;
    voyage.crates = CANON.cratesOverboard;
    return voyage;
  }
  if (shotNumber === 4) {
    voyage.phase = 'tally';
    voyage.gold = CANON.goldFinal;
    voyage.heel = CANON.heelAfterDump;
    voyage.speed = CANON.speedAfterDump;
    voyage.wind = CANON.windFinal;
    voyage.reload = CANON.reloadFinal;
    voyage.hull = CANON.hullFinal;
    voyage.cacao = CANON.cacaoFinal;
    voyage.powder = CANON.powderFinal;
    voyage.ports = CANON.portsFinal;
    voyage.kills = CANON.killsFinal;
    voyage.ballastTons = CANON.ballastFinal.tons;
    voyage.ballastPct = CANON.ballastFinal.pct;
    voyage.picked = 1;
    voyage.bought = true;
    voyage.dumped = true;
    voyage.fired = true;
    voyage.struck = true;
    voyage.enemyHull = CANON.enemyHull;
    voyage.crates = CANON.cratesOverboard;
    return voyage;
  }
  voyage.phase = 'sail';
  return voyage;
}

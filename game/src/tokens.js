// FOGDUSK — identity + token system for this pirate game.
// One look across all four shots: a fog-dusk charted sea. Violet dusk sky over an
// ember horizon, deep teal-fog water with a faint chart grid, parchment panels and
// cream sails, a bright gold cannon arc against a dashed red miss arc. Boldness is
// spent in exactly one place: the gold arc. Everything else stays quiet and disciplined.
// (Deliberately NOT the default-AI cream+terracotta / near-black+acid look: the sea
// is teal-fog, the sky is violet, the display face is a book serif, not a SaaS sans.)
export const IDENTITY = 'FOGDUSK';
export const SHIP_NAME = 'FOGDUSK';
export const ENEMY_NAME = 'CRIMSON SLOOP';

export const PALETTE = {
  skyTop: '#241A44',
  skyMid: '#4A2A52',
  horizonLine: '#C65A2E',
  seaDeep: '#0D2833',
  seaMist: '#123845',
  gridLine: 'rgba(190, 220, 220, 0.07)',
  parchment: '#F2E3C2',
  parchmentDim: '#E4D3AC',
  ink: '#1E2A26',
  inkSoft: '#4A3F2E',
  sailCream: '#F6EBCF',
  sailShade: '#DCC99A',
  hullBrown: '#4A2E1B',
  hullDark: '#2E1C10',
  cannonGold: '#E8A33D',
  goldArc: '#FFC53D',
  redArc: '#E8483F',
  sloopDark: '#7E2318',
  sloopBright: '#E8483F',
  tealLine: '#2E8B8B',
  heelRed: '#D43D2A',
  moonFace: '#F2E9CF',
  moonCrater: '#D8CBA8',
  compassGold: '#E8A33D',
  compassFace: '#241A12',
  bannerRed: '#C93326',
  pillGold: '#E8A33D',
  barFill: '#2E8B8B',
  barHurt: '#D43D2A',
  fogBank: 'rgba(191, 211, 214, 0.10)',
  wakeFoam: 'rgba(240, 244, 238, 0.75)',
};

export const FONTS = {
  display: "Georgia, 'Times New Roman', serif",
  label: "Georgia, 'Times New Roman', serif",
};

// Canon numbers — the whole voyage, one source of truth. No number is hardcoded
// at a draw site; every label reads from here or from the live state in state.js.
export const CANON = {
  goldStart: 1240,
  goldAfterPort: 1060,
  goldAfterPrize: 2460,
  goldFinal: 2860,
  portCost: 180,
  prizeGold: 1400,
  cargoGold: 640,
  wagesGold: 240,
  heelStart: 14,
  heelLoaded: 20,
  heelAfterDump: 9,
  speedStart: 9.2,
  speedLoaded: 7.8,
  speedAfterDump: 8.4,
  windStart: 'NW 14',
  windFinal: 'W 18',
  windSeries: [14, 14, 18],
  heelSeries: [14, 20, 9],
  reloadStart: 3.6,
  reloadFinal: 4.1,
  ballastStart: { tons: 44, total: 120, pct: 37 },
  ballastFinal: { tons: 60, total: 120, pct: 50 },
  cacaoStart: 12,
  cacaoLoaded: 24,
  cacaoFinal: 18,
  powderStart: 8,
  powderFinal: 6,
  crewCount: 24,
  hullStart: 100,
  hullFinal: 31,
  hullLost: 69,
  portsStart: '1/6',
  portsFinal: '2/6',
  killsStart: 0,
  killsFinal: 1,
  enemyHull: 42,
  cratesOverboard: 6,
};

export const PORTS = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];
export const PICK_LINES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];

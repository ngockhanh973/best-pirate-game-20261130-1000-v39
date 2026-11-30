// Fixed stage geometry for the 1280x800 canvas. Every draw module reads its
// positions from here, so a gap fixed in one place stays fixed everywhere.
// The two v39 fixes live here: the compass sits far enough right that the
// CRIMSON SLOOP label ends 22px short of its ring, and the gold arc is drawn
// 6.5px thick in drawArcs.
export const STAGE = {
  width: 1280,
  height: 800,
  skyBottom: 92,
  moon: { px: 590, py: 54, radius: 46 },
  ringsCenter: { px: 655, py: 358 },
  ringsRadii: [52, 95, 138],
  targetCross: { px: 748, py: 106, radius: 14 },
  muzzle: { px: 505, py: 512 },
  ownShip: { px: 300, py: 515 },
  ownShipBattle: { px: 300, py: 520 },
  sloop: { px: 945, py: 330 },
  sloopLabelY: 372,
  compass: { px: 1108, py: 420, radius: 56 },
  chartBox: { px: 790, py: 505, width: 480, height: 187 },
  helmPanel: { px: 12, py: 10, width: 373, height: 140 },
  windPanel: { px: 835, py: 10, width: 433, height: 108 },
  footerY: 752,
  footerHeight: 34,
};

// Chart route layouts. Labels are placed by hand so same-row neighbours sit
// at least 40px apart and every label clears its box edge by at least 5px.
export const CHART_LARGE = {
  box: { px: 790, py: 505, width: 480, height: 187 },
  title: { px: 806, py: 530 },
  points: {
    COPPERLAW: { px: 828, py: 655 },
    MARROW: { px: 925, py: 592 },
    GULLREST: { px: 1050, py: 556 },
    SALTPIRE: { px: 1180, py: 556 },
    WRECKBELL: { px: 1040, py: 655 },
    BLACKTIDE: { px: 1190, py: 655 },
  },
  labels: {
    COPPERLAW: { px: 800, py: 681, align: 'left' },
    MARROW: { px: 925, py: 570, align: 'center' },
    GULLREST: { px: 1050, py: 534, align: 'center' },
    SALTPIRE: { px: 1180, py: 534, align: 'center' },
    WRECKBELL: { px: 1040, py: 681, align: 'center' },
    BLACKTIDE: { px: 1190, py: 681, align: 'center' },
  },
};

export const CHART_SMALL = {
  box: { px: 128, py: 200, width: 452, height: 178 },
  title: { px: 140, py: 222 },
  points: {
    COPPERLAW: { px: 170, py: 345 },
    MARROW: { px: 230, py: 290 },
    GULLREST: { px: 356, py: 255 },
    SALTPIRE: { px: 488, py: 255 },
    WRECKBELL: { px: 356, py: 345 },
    BLACKTIDE: { px: 488, py: 345 },
  },
  labels: {
    COPPERLAW: { px: 140, py: 371, align: 'left' },
    MARROW: { px: 230, py: 268, align: 'center' },
    GULLREST: { px: 356, py: 233, align: 'center' },
    SALTPIRE: { px: 488, py: 233, align: 'center' },
    WRECKBELL: { px: 356, py: 371, align: 'center' },
    BLACKTIDE: { px: 488, py: 371, align: 'center' },
  },
};

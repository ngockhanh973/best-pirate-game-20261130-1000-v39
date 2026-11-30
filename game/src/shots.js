// One file draws all four shots from the one voyage state. A shot is a moment
// in the same game, never a separate scene: sail, port, battle, tally.
import { STAGE, CHART_LARGE } from './drawLayout.js';
import { drawSkyAndSea } from './drawSky.js';
import { drawStars } from './drawStars.js';
import { drawMoon } from './drawMoon.js';
import { drawShip } from './drawShip.js';
import { drawSloop } from './drawSloop.js';
import { drawCompass } from './drawCompass.js';
import { drawChart } from './drawChart.js';
import { drawHelmPanel, drawWindPanel, drawFooter } from './drawPanels.js';
import { drawPill } from './drawPills.js';
import { drawRedArc, drawGoldArc } from './drawArcs.js';
import { drawRings, drawTargetCross, drawFallOfShot } from './drawRings.js';
import { drawIslands } from './drawIslands.js';
import { drawWake } from './drawWake.js';
import { drawDumpBanner, drawBeforePill, drawAfterPills, drawStruckPill } from './drawBanner.js';
import { drawCrates } from './drawCrates.js';
import { drawPort } from './drawPort.js';
import { drawTally } from './drawTally.js';

function drawSeaBattle(ctx, voyage, bearing, showHullLoss = false) {
  drawSkyAndSea(ctx);
  drawStars(ctx);
  drawMoon(ctx);
  drawIslands(ctx, showHullLoss);
  drawWake(ctx);
  drawShip(ctx, STAGE.ownShip.px, STAGE.ownShipBattle.py, voyage.heel, 1);
  drawSloop(ctx, STAGE.sloop.px, STAGE.sloop.py, voyage.heel, 1, STAGE.sloopLabelY, 20);
  drawCompass(ctx, STAGE.compass, bearing);
  drawChart(ctx, CHART_LARGE, 16);
  drawRings(ctx);
  drawTargetCross(ctx);
  drawHelmPanel(ctx, voyage);
  drawWindPanel(ctx, voyage);
  drawFooter(ctx, voyage);
}

export function drawShot(ctx, voyage) {
  if (voyage.phase === 'port') {
    drawSkyAndSea(ctx);
    drawStars(ctx);
    drawMoon(ctx, 60, 55, 48);
    drawPort(ctx, voyage);
    drawShip(ctx, 215, 700, voyage.heel, 0.5);
    drawSloop(ctx, 950, 695, voyage.heel, 0.55, 733, 15);
    drawPill(ctx, 890, 752, 120, 34, 'SAIL ON', 16);
    drawFooter(ctx, voyage, false);
    return;
  }
  if (voyage.phase === 'battle') {
    drawSeaBattle(ctx, voyage, 270, true);
    drawRedArc(ctx, STAGE.muzzle, STAGE.targetCross);
    drawGoldArc(ctx, STAGE.muzzle, STAGE.ringsCenter);
    drawFallOfShot(ctx);
    drawDumpBanner(ctx);
    drawBeforePill(ctx);
    drawAfterPills(ctx, voyage);
    drawCrates(ctx);
    drawStruckPill(ctx);
    return;
  }
  if (voyage.phase === 'tally') {
    drawSkyAndSea(ctx);
    drawStars(ctx);
    drawTally(ctx);
    drawFooter(ctx, voyage);
    return;
  }
  drawSeaBattle(ctx, voyage, 315);
  drawRedArc(ctx, STAGE.muzzle, STAGE.targetCross);
  drawPill(ctx, 140, 160, 275, 30, 'ARC BENDS WITH HEEL — MISS', 15);
  drawPill(ctx, 480, 592, 145, 32, 'ENEMY 2.1 nm', 15);
}

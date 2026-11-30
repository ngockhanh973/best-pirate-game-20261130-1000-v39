// FOGDUSK boot: a fixed 1280x800 canvas scaled to the window, one voyage
// state, four screenshot moments. ?shot=1..4 jumps to a moment; without it the
// game starts at sail and the keys walk the voyage. The state is exposed as
// window.__fogdusk so a play-tester can read the canon numbers live.
import { STAGE } from './drawLayout.js';
import { freshVoyage, presetForShot } from './state.js';
import { drawShot } from './shots.js';
import { attachInput } from './input.js';

const canvas = document.getElementById('game');
const statusLine = document.getElementById('status');
const shotParam = new URLSearchParams(window.location.search).get('shot');
const shotNumber = shotParam === null ? 0 : Number(shotParam);
const voyage = shotNumber >= 1 && shotNumber <= 4 ? presetForShot(shotNumber) : freshVoyage();
window.__fogdusk = voyage;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
  canvas.style.width = `${Math.floor(STAGE.width * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE.height * scale)}px`;
}

function redraw() {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, STAGE.width, STAGE.height);
  drawShot(ctx, voyage);
}

canvas.width = STAGE.width;
canvas.height = STAGE.height;
fitCanvas();
window.addEventListener('resize', fitCanvas);
attachInput(voyage, statusLine, redraw);
redraw();

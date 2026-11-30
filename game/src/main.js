// Boot and the one loop: input every frame, the match in fixed 1/60 s steps,
// the renderer paints what is there. Screens: title, select, play, draft,
// paused, result. ?shot=cover|guard|draft|ko (&seed=N) stages that scene,
// paints it twice and sets window.__shotReady for a screenshot.
import { FIELD, STEP } from './core/config.js';
import { createState } from './core/state.js';
import { createInput, ACTION_CONFIRM, ACTION_PAUSE } from './core/input.js';
import { stepMatch, stepAmbient } from './core/loop.js';
import { stageShot } from './systems/shots.js';
import { renderScene } from './render/scene.js';
import { spawnDrift } from './render/lighting.js';
import { startFight, onMatchOver, handleAction } from './core/flow.js';
import { loadFeats } from './core/storage.js';
import { drainEvents } from './core/events.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
canvas.width = FIELD.width;
canvas.height = FIELD.height;
const state = createState({ seed });
state.featsUnlocked = loadFeats();
state.overlay = null;
const input = createInput(canvas);
let acc = 0;
let last = performance.now();

function handleKeys() {
  const acts = input.takeActions();
  if (input.pressed.has('KeyH') && state.mode === 'training' && state.screen === 'play') {
    state.showReach = !state.showReach;
    input.pressed.delete('KeyH'); // toggle only; do not also fire P1's special
  }
  if (acts & ACTION_PAUSE) {
    if (state.screen === 'play') state.screen = 'paused';
    else if (state.screen === 'paused') state.screen = 'play';
    else if (state.overlay) state.overlay = null;
    return;
  }
  if (state.screen === 'title' && (acts & ACTION_CONFIRM)) {
    state.mode = ['versus', 'arcade', 'endless', 'training'][state.titleChoice] || 'versus';
    state.screen = 'select';
  }
  if (state.screen === 'select' && (acts & ACTION_CONFIRM)) startFight(state);
}
function countRound() {
  if (state.phase === 'end' && !state.roundCounted) {
    state.roundCounted = true;
    const w = state.p1.wins > state.prevWins.p1 ? state.p1 : state.p2.wins > state.prevWins.p2 ? state.p2 : null;
    if (w) {
      state.stats.roundsWon += 1;
      if (w.hp >= w.maxHp) state.stats.perfectRound = true;
      if (w.hp < w.maxHp * 0.2) state.stats.comeback = true;
      if (w.lastMove === 'SUPER') state.stats.superFinish = true;
    }
    state.prevWins = { p1: state.p1.wins, p2: state.p2.wins };
  }
  if (state.phase === 'intro') state.roundCounted = false;
}
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  handleKeys(); // before the step, so the [H] toggle can swallow the press
  if (state.screen === 'play') {
    acc += dt;
    while (acc >= STEP) { stepMatch(state, input); acc -= STEP; }
    if (state.matchOver && state.phase === 'end') onMatchOver(state);
    countRound();
    spawnDrift(state);
  } else if (state.screen === 'title' || state.screen === 'select') {
    stepAmbient(state, dt);
    spawnDrift(state);
  }
  handleAction(state, input.clickButton());
  input.registerButtons(renderScene(ctx, state, state.overlay));
  for (const e of drainEvents(state)) status.textContent = e.message;
  input.endFrame();
}
if (shot) {
  // Staged screenshot: stageShot returns the screen the shot needs
  // (the draft shot is the Select screen, not a fight).
  const staged = stageShot(shot, state);
  state.screen = (staged && staged.screen) || 'play';
  let painted = 0;
  (function paint() {
    input.registerButtons(renderScene(ctx, state, null));
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  })();
} else {
  requestAnimationFrame(frame);
}

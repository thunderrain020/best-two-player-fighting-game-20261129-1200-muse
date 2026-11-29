// Screenshot scenes behind ?shot=cover|guard|draft|ko. Each plays the real
// rules forward from a fresh match, steered by the Standard AI on both sides.
import { FIGHTER_BY_ID } from '../data/fighters.js';
import { ARENA_BY_ID } from '../data/arenas.js';
import { createFighter, setState } from '../entities/fighter.js';
import { decideAI } from './ai.js';
import { applyIntent, startMove } from './combat.js';
import { stepPhysics } from './physics.js';
import { stepCombat } from './combat.js';
import { stepProjectiles } from '../entities/projectile.js';
import { stepParticles, burstSparks } from '../entities/particle.js';
import { stepCallouts, spawnCallout } from '../entities/callout.js';
import { rollDraft } from './draft.js';
import { STEP } from '../core/config.js';
import { layoutProps } from '../data/props.js';
import { createRandom } from '../core/rng.js';

function simStep(state) {
  const frame = state.frame;
  const i1 = decideAI(state, state.p1, state.p2, state.rng, frame);
  const i2 = decideAI(state, state.p2, state.p1, state.rng, frame);
  applyIntent(state, state.p1, i1, frame);
  applyIntent(state, state.p2, i2, frame);
  stepPhysics(state, STEP);
  stepCombat(state, STEP);
  stepProjectiles(state, STEP);
  stepParticles(state, STEP);
  stepCallouts(state);
  state.frame += 1;
}

function stageMatch(state, p1Id, p2Id, arenaId, seconds) {
  state.p1 = createFighter(FIGHTER_BY_ID[p1Id], 0, 440);
  state.p2 = createFighter(FIGHTER_BY_ID[p2Id], 1, 840);
  state.arena = ARENA_BY_ID[arenaId];
  state.arenaIndex = Object.keys(ARENA_BY_ID).indexOf(arenaId);
  state.props = layoutProps(state.arena, createRandom(state.seed + 7 + state.arenaIndex));
  state.difficulty = 'standard';
  state.phase = 'fight';
  state.phaseT = 0;
  state.round = 1;
  state.timerFrames = 60 * 60 * 10;
  state.p1.hp = 5000; state.p2.hp = 5000;
  state.p1.maxHp = 5000; state.p2.maxHp = 5000;
  state.projectiles = [];
  state.particles = [];
  state.callouts = [];
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) simStep(state);
  state.p1.maxHp = state.p1.def.hp;
  state.p2.maxHp = state.p2.def.hp;
  state.showReach = false;
  state.showDraft = false;
  state.showResultStrip = false;
  state.draftCompact = false;
  state.draftChoices = null;
}

export function stageShot(name, state) {
  if (name === 'guard') {
    stageMatch(state, 'bram', 'meiling', 'kiln', 6);
    state.p1.hp = 820; state.p2.hp = 790;
    state.p1.x = 560; state.p2.x = 682;
    state.p1.facing = 1; state.p2.facing = -1;
    state.p1.maxHp = state.p1.def.hp; state.p2.maxHp = state.p2.def.hp;
    state.timerFrames = 99 * 60 - 30 * 60;
    startMove(state.p2, 'SP1', state);
    setState(state.p2, 'active'); state.p2.moveT = 1;
    state.p1.guard = true; state.p1.justGuardT = 4;
    state.p1.heat = 40; state.p2.heat = 28;
    state.p1.guardPts = 55; state.p2.guardPts = 100;
    state.showReach = true;
    // P1 has no active move: the frame strip must read P2's incoming SP1.
    state.p1.move = null; state.p1.moveDef = null;
    spawnCallout(state, state.p1.x - 40, 612 + state.p1.y - 230, 'JUST GUARD! +4f', '#7fe3ff', true);
    burstSparks(state, state.p1.x - 20, 612 + state.p1.y - 90, 1, '#7fe3ff', 10);
    return { screen: 'play' };
  }
  if (name === 'draft') {
    stageMatch(state, 'vespera', 'taro', 'belltower', 7);
    state.p1.hp = 640; state.p2.hp = 700;
    state.p1.x = 560; state.p2.x = 720;
    state.p1.facing = 1; state.p2.facing = -1;
    // Mid-air special clash, high above the bottom relic strip.
    state.p1.y = -130; state.p2.y = -130;
    state.p1.onGround = false; state.p2.onGround = false;
    state.timerFrames = 99 * 60 - 42 * 60;
    startMove(state.p1, 'SP1', state);
    startMove(state.p2, 'SP3', state);
    setState(state.p1, 'active'); state.p1.moveT = 1;
    setState(state.p2, 'active'); state.p2.moveT = 1;
    state.p1.heat = 72; state.p2.heat = 58;
    state.draftChoices = rollDraft(state.rng, [], 3);
    state.showDraft = true;
    state.draftCompact = true;
    burstSparks(state, 640, 400, 1, '#ffd76a', 14);
    burstSparks(state, 640, 400, -1, '#ff8a3c', 12);
    return { screen: 'play' };
  }
  if (name === 'ko') {
    stageMatch(state, 'sora', 'kaelen', 'forge', 9);
    state.p1.hp = 420; state.p2.hp = 0;
    state.p1.x = 560; state.p2.x = 700;
    state.p1.facing = 1; state.p2.facing = -1;
    state.stats.maxCombo = 9; state.stats.punishes = 3;
    state.stats.justGuards = 4; state.stats.totalDmg = 1000;
    state.featsUnlocked = ['FIRST BLOOD'];
    state.p1.wins = 2; state.p2.wins = 0;
    state.round = 2;
    state.timerFrames = 99 * 60 - 61 * 60;
    state.p2.ko = true;
    setState(state.p2, 'ko');
    setState(state.p1, 'win');
    state.phase = 'end';
    state.phaseT = 40;
    state.slowmo = 20;
    state.showResultStrip = true;
    burstSparks(state, state.p2.x, 612 + state.p2.y - 80, -1, '#ffd76a', 16);
    return { screen: 'play' };
  }
  // Default: cover — peak climax clash on Lantern Wharf, fighters centred
  // and close so the heavy tonfa lands with sparks and callouts in frame.
  stageMatch(state, 'sora', 'kaelen', 'wharf', 8);
  state.p1.hp = 780; state.p2.hp = 540;
  state.p1.x = 545; state.p2.x = 668;
  state.p1.facing = 1; state.p2.facing = -1;
  state.p1.vx = 0; state.p2.vx = 0;
  // Both fighters grounded for a clean clash.
  state.p1.y = state.p2.y = 0;
  state.p1.onGround = state.p2.onGround = true;
  state.timerFrames = 99 * 60 - 6;
  startMove(state.p1, 'HP', state);
  setState(state.p1, 'active'); state.p1.moveT = 1; // heavy tonfa mid-swing
  setState(state.p2, 'hitstun'); state.p2.stateT = 0; state.p2.hitstunFrames = 17;
  state.p1.combo = 5; state.p1.comboTimer = 90; state.p1.comboDmg = 184;
  state.p1.heat = 55; state.p2.heat = 30;
  state.hitstop = 6;
  spawnCallout(state, state.p2.x + 220, 612 + state.p2.y - 170, 'COUNTER! +180', '#ff8a3c', true);
  spawnCallout(state, state.p1.x - 60, 612 + state.p1.y - 90, '5-HIT! · 184 DMG', '#f2c94c', false);
  burstSparks(state, state.p2.x - 20, 612 + state.p2.y - 90, 1, '#ffd76a', 14);
  return { screen: 'play' };
}

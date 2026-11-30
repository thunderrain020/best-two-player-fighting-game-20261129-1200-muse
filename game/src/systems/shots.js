// ?shot=cover|guard|draft|ko. Frozen frames (no loop runs) — staged
// callouts/hitstop/sparks sit exactly as placed. World coords; 1.18x
// camera, focusY 378: floor (612) -> screen y=636.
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
  const f = state.frame;
  const i1 = decideAI(state, state.p1, state.p2, state.rng, f);
  const i2 = decideAI(state, state.p2, state.p1, state.rng, f);
  applyIntent(state, state.p1, i1, f); applyIntent(state, state.p2, i2, f);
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
  state.phase = 'fight';
  state.phaseT = 0;
  state.round = 1;
  state.timerFrames = 36000;
  state.p1.hp = state.p2.hp = state.p1.maxHp = state.p2.maxHp = 5000;
  state.projectiles = [];
  state.particles = [];
  state.callouts = [];
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) simStep(state);
  for (const f of [state.p1, state.p2]) f.maxHp = f.def.hp;
  state.showReach = state.showReachArc = state.showDraft = state.showResultStrip = state.draftCompact = false;
  state.coverStrip = state.hideReachLabels = false; state.camFocus = undefined; state.hitstop = 0;
  state.draftChoices = state.lastImpact = state.trainingDummy = null;
  state.p1.flash = state.p2.flash = state.shake = 0;
  state.callouts = []; state.particles = []; state.projectiles = [];
}

export function stageShot(name, state) {
  if (name === 'guard') {
    stageMatch(state, 'bram', 'meiling', 'kiln', 6);
    state.p1.hp = 820; state.p2.hp = 790; state.p1.x = 550; state.p2.x = 700;
    state.p1.facing = 1; state.p2.facing = -1; state.timerFrames = 69 * 60;
    startMove(state.p2, 'SP1', state); setState(state.p2, 'active'); state.p2.moveT = 1;
    state.p1.guard = true; state.p1.justGuardT = 4;
    state.p1.heat = 40; state.p2.heat = 28; state.p1.guardPts = 55; state.p2.guardPts = 100;
    state.showReach = true; state.trainingDummy = 'GUARD HIGH'; state.p1.move = state.p1.moveDef = null;
    spawnCallout(state, 640, 183, 'JUST GUARD! +4f', '#7fe3ff', true);
    burstSparks(state, 530, 522, 1, '#7fe3ff', 10);
    return { screen: 'play' };
  }
  if (name === 'draft') {
    stageMatch(state, 'vespera', 'taro', 'belltower', 7);
    state.p1.hp = 640; state.p2.hp = 700; state.p1.x = 560; state.p2.x = 720;
    state.p1.facing = 1; state.p2.facing = -1;
    state.p1.y = state.p2.y = -31; state.p1.onGround = state.p2.onGround = false;
    state.timerFrames = 57 * 60;
    startMove(state.p1, 'SP1', state); startMove(state.p2, 'SP3', state);
    setState(state.p1, 'active'); state.p1.moveT = 1; setState(state.p2, 'active'); state.p2.moveT = 1;
    state.p1.heat = 72; state.p2.heat = 58;
    state.draftChoices = rollDraft(state.rng, [], 3);
    state.showDraft = state.draftCompact = state.showReachArc = state.hideReachLabels = true;
    // Bell-polearm held level: staff stays below the strip (y>=160).
    state.p1.poleLevel = true;
    burstSparks(state, 640, 400, 1, '#ffd76a', 14); burstSparks(state, 640, 400, -1, '#ff8a3c', 12);
    return { screen: 'play' };
  }
  if (name === 'ko') {
    stageMatch(state, 'sora', 'kaelen', 'forge', 9);
    state.p1.hp = 420; state.p2.hp = 0; state.p1.x = 560; state.p2.x = 700;
    state.p1.facing = 1; state.p2.facing = -1;
    const st = state.stats;
    st.maxCombo = 9; st.punishes = 3; st.justGuards = 4; st.totalDmg = 1040;
    st.counters = 4; st.guardBreaks = 2; st.throwTechs = 1;
    state.featsUnlocked = ['FIRST BLOOD'];
    state.p1.wins = 2; state.p2.wins = 1; state.round = 3; state.timerFrames = 38 * 60;
    state.p2.ko = true; setState(state.p2, 'ko'); setState(state.p1, 'win');
    state.phase = 'end'; state.phaseT = 40; state.slowmo = 20; state.showResultStrip = true;
    // Floor screen y=676: ledger (ends 214) clears Sora's hat (225).
    state.camFocus = 344;
    burstSparks(state, 700, 532, -1, '#ffd76a', 16);
    return { screen: 'play' };
  }
  stageMatch(state, 'sora', 'kaelen', 'wharf', 8);
  state.p1.hp = 780; state.p2.hp = 540; state.p1.x = 545; state.p2.x = 695;
  state.p1.facing = 1; state.p2.facing = -1;
  state.p1.y = state.p2.y = 0; state.p1.onGround = state.p2.onGround = true;
  state.timerFrames = 5934;
  startMove(state.p1, 'HP', state); setState(state.p1, 'active'); state.p1.moveT = 1;
  setState(state.p2, 'hitstun'); state.p2.hitstunFrames = 17;
  state.p1.combo = 5; state.p1.comboTimer = 90; state.p1.comboDmg = 184; state.p1.heat = 55; state.p2.heat = 30;
  state.hitstop = 13;
  state.lastImpact = { x: 675, y: 522, dir: 1, counter: true };
  // Callouts on the upper-HUD edges (screen y=130); band below 160 stays clear.
  spawnCallout(state, 284, 183, 'COUNTER! +180', '#ff8a3c', false, 30);
  spawnCallout(state, 640, 183, 'CAUGHT IN STARTUP · +20% DMG', '#ff8a3c', false, 24);
  spawnCallout(state, 1004, 183, '5-HIT! · 184 DMG', '#f2c94c', false, 30);
  state.coverStrip = true;
  burstSparks(state, 675, 522, 1, '#ffd76a', 14);
  return { screen: 'play' };
}

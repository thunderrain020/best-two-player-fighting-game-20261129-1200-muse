// Fight flow: starting moves, move/stun clocks, hit tests, timer and phases.
// Hit resolution is in hits.js; round setup/teardown in rounds.js.
import { WIN_ROUNDS } from '../core/config.js';
import { moveFor } from '../data/moves.js';
import { attackBox, hurtBox, overlaps, projectileBox } from '../entities/hitbox.js';
import { setState, canAct } from '../entities/fighter.js';
import { isGuarding, guardBlocks, applyBlock } from './guard.js';
import { canHeatBurst, canSuper, spendHeat } from './heat.js';
import { testAttack, resolveHit } from './hits.js';
import { startRound, endRound } from './rounds.js';
import { spawnProjectile } from '../entities/projectile.js';
import { pushInput, takeBuffered } from './buffer.js';

// One frame of intent: movement, guard, jumps, dashes, attacks (busy ones buffer 6f).
export function applyIntent(state, f, intent, frame) {
  if (!f || f.ko || state.phase !== 'fight') return;
  const foe = f === state.p1 ? state.p2 : state.p1;
  if (intent.guard && !f.wasGuarding) f.justGuardT = 4;
  f.wasGuarding = intent.guard;
  if (canAct(f)) {
    const heldGuard = intent.guard || (intent.dir !== 0 && intent.dir === -f.facing);
    f.guard = heldGuard && f.onGround;
    f.guardLow = f.guard && intent.crouch;
    if (intent.jump && f.onGround) {
      f.vy = -f.def.jumpV; f.onGround = false; setState(f, 'jump');
    } else if (intent.crouch) {
      setState(f, 'crouch'); f.vx = 0;
    } else if (intent.dir !== 0) {
      setState(f, 'walk');
      f.vx = intent.dir * f.def.walk * f.mods.speedMul;
    } else {
      setState(f, 'idle'); f.vx = 0;
    }
    const dist = Math.abs(foe.x - f.x);
    if (intent.throw && dist < 70) startMove(f, 'THROW', state);
    else if (intent.super) startMove(f, 'SUPER', state);
    else if (intent.heat) startMove(f, 'HEAT', state);
    else if (intent.special) startMove(f, !f.onGround ? 'jSP' : !foe.onGround ? 'SP2' : 'SP1', state);
    else if (intent.heavy) startMove(f, !f.onGround ? 'jHP' : intent.crouch ? '2HP' : 'HP', state);
    else if (intent.light) startMove(f, !f.onGround ? 'jLP' : intent.crouch ? '2LP' : 'LP', state);
    else if (intent.dash) {
      f.dashDir = intent.dir !== 0 ? intent.dir : f.facing;
      setState(f, 'dash');
    }
  } else {
    // Busy: buffer the attack, and keep holding guard.
    f.guard = intent.guard && f.onGround;
    if (intent.light) pushInput(f.buffer, 'LP', frame);
    if (intent.heavy) pushInput(f.buffer, 'HP', frame);
    if (intent.special) pushInput(f.buffer, 'SP1', frame);
    const buffered = takeBuffered(f.buffer, frame);
    if (buffered && canAct(f)) startMove(f, buffered, state);
  }
  if (['startup', 'active', 'recovery'].includes(f.state) && f.moveDef && f.moveDef.chain && intent.light && f.moveT > f.moveDef.startup) {
    startMove(f, f.moveDef.chain, state);
  }
}

export function startMove(f, moveId, state) {
  const def = moveFor(f.def.id, moveId);
  if (!def) return false;
  if (moveId === 'HEAT' && !canHeatBurst(f)) return false;
  if (moveId === 'SUPER' && !canSuper(f)) return false;
  if (moveId === 'HEAT') spendHeat(f, 34);
  if (moveId === 'SUPER') spendHeat(f, 67);
  if (moveId === 'HEAT' || moveId === 'SUPER') state.stats.heatSpent = true;
  f.lastMove = moveId;
  f.move = moveId; f.moveDef = def; f.moveT = 0; f.hasHit = false; f.projSpawned = false;
  setState(f, 'startup');
  return true;
}

function advanceMove(f, state) {
  if (!['startup', 'active', 'recovery'].includes(f.state)) return;
  f.moveT += 1;
  const m = f.moveDef;
  if (!m) { setState(f, 'idle'); return; }
  if (f.state === 'startup' && f.moveT > m.startup) {
    setState(f, 'active');
    f.moveT = 0;
    if (m.proj && !f.projSpawned) { f.projSpawned = true; spawnProjectile(state, f, m); }
  } else if (f.state === 'active' && f.moveT > m.active) {
    setState(f, 'recovery');
    f.moveT = 0;
  } else if (f.state === 'recovery' && f.moveT > m.recovery) {
    setState(f, 'idle');
    f.move = null; f.moveDef = null;
  }
}

function advanceStun(f) {
  f.stateT += 1;
  if (f.state === 'hitstun' && f.stateT >= (f.hitstunFrames || 12)) setState(f, 'idle');
  else if (f.state === 'blockstun' && f.stateT >= (f.blockstunFrames || 10)) setState(f, 'idle');
  else if (f.state === 'knockdown' && f.stateT >= (f.knockdownFrames || 42)) setState(f, 'idle');
  else if (f.state === 'dash') {
    f.vx = f.facing * (f.dashDir || 1) * 720;
    if (f.stateT >= 12) { f.vx = 0; setState(f, 'idle'); }
  }
  if (f.justGuardT > 0) f.justGuardT -= 1;
  if (f.flash > 0) f.flash -= 1;
  if (f.comboTimer > 0) { f.comboTimer -= 1; if (f.comboTimer === 0) f.combo = 0; }
}

export function stepCombat(state, dt) {
  const [a, b] = [state.p1, state.p2];
  if (state.hitstop > 0) { state.hitstop -= 1; return; }
  if (state.phase === 'intro') {
    state.phaseT += 1;
    if (state.phaseT >= 70) { state.phase = 'fight'; state.phaseT = 0; }
    return;
  }
  if (state.phase === 'end') {
    state.phaseT += 1;
    if (state.slowmo > 0) state.slowmo -= 1;
    if (state.phaseT >= 100) {
      if (a.wins >= WIN_ROUNDS || b.wins >= WIN_ROUNDS) state.matchOver = true;
      else startRound(state);
    }
    return;
  }
  state.timerFrames -= 1;
  if (state.timerFrames <= 0) {
    const w = a.hp === b.hp ? null : a.hp > b.hp ? a : b;
    endRound(state, w);
    return;
  }
  for (const f of [a, b]) {
    f.prevState = f.state;
    advanceMove(f, state);
    advanceStun(f);
  }
  testAttack(state, a, b);
  testAttack(state, b, a);
  for (const p of state.projectiles) {
    if (!p.active || p.hitDone) continue;
    const target = p.owner === a ? b : a;
    if (target.state === 'ko') continue;
    if (overlaps(projectileBox(p), hurtBox(target))) {
      p.hitDone = true; p.active = false;
      const mv = { ...moveFor(p.owner.def.id, 'SP1'), dmg: p.dmg };
      if (isGuarding(target) && guardBlocks(target, mv)) applyBlock(state, p.owner, target, mv);
      else resolveHit(state, p.owner, target, mv, false);
    }
  }
  for (const f of [a, b]) {
    if (f.hp <= 0 && !f.ko) {
      f.ko = true;
      setState(f, 'ko');
      endRound(state, f === a ? b : a);
      return;
    }
  }
}

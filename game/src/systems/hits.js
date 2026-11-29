// Hit resolution: damage, counter hits, guard interaction, combos, hitstop,
// sparks and callouts. Called from combat.js during the active frames of a
// move and from projectile impacts.
import { FIELD } from '../core/config.js';
import { attackBox, hurtBox, overlaps } from '../entities/hitbox.js';
import { setState } from '../entities/fighter.js';
import { isGuarding, guardBlocks, applyBlock } from './guard.js';
import { addHeat } from './heat.js';
import { spawnCallout } from '../entities/callout.js';
import { burstSparks, burstDust, burstRing, burstImpact } from '../entities/particle.js';

export function resolveHit(state, attacker, defender, move, counter) {
  // Live combat shows only the two edge-anchored popups (COUNTER! /
  // JUST GUARD!); every other callout is Training Lab telemetry.
  const lab = state.mode === 'training' || state.showReach;
  const dmg = Math.max(1, Math.round(move.dmg * attacker.mods.dmgMul * defender.mods.takenMul * (counter ? 1.25 : 1)));
  defender.hp = Math.max(0, defender.hp - dmg);
  defender.lastHitBy = move.name;
  if (move.type === 'throw') state.stats.throws += 1;
  state.stats.totalDmg = (state.stats.totalDmg || 0) + dmg;
  addHeat(attacker, 5);
  addHeat(defender, 4);
  state.hitstop = move.hs + (counter ? 3 : 0);
  state.shake = Math.min(10, 4 + move.hs);
  defender.flash = 6;
  const hx = defender.x - defender.facing * 20;
  const hy = FIELD.groundY + defender.y - 90;
  state.lastImpact = { x: hx, y: hy, dir: attacker.facing, counter };
  if (counter) state.stats.counters = (state.stats.counters || 0) + 1;
  burstImpact(state, hx, hy, attacker.facing, counter ? '#ff8a3c' : '#ffd76a', counter ? 18 : 12);
  if (move.kd || defender.hp <= 0) {
    setState(defender, 'knockdown');
    defender.stateT = 0;
    defender.knockdownFrames = 42;
    burstDust(state, defender.x, defender.y, 8);
  } else {
    setState(defender, 'hitstun');
    defender.stateT = 0;
    defender.hitstunFrames = move.hstun;
  }
  const continuing = attacker.comboTimer > 0;
  attacker.combo = continuing ? attacker.combo + 1 : 1;
  attacker.comboDmg = continuing ? attacker.comboDmg + dmg : dmg;
  attacker.comboTimer = 90;
  state.stats.maxCombo = Math.max(state.stats.maxCombo, attacker.combo);
  if (lab && attacker.combo >= 2) spawnCallout(state, attacker.x, attacker.y - 170, `${attacker.combo}-HIT! · ${attacker.comboDmg} DMG`, '#f2c94c', false);
  if (counter) spawnCallout(state, 640, 122, 'COUNTER! +180', '#ff8a3c', false);
  if (move.type === 'throw') {
    if (lab) spawnCallout(state, hx, hy - 70, 'THROW!', '#ff8a3c', true);
    burstRing(state, hx, hy, '#ff8a3c');
  }
  // Cross-up: an air attack that lands from behind — the attacker's facing
  // is stale from before the jump, so it points away from the defender.
  if (move.air && attacker.facing !== Math.sign(defender.x - attacker.x) && defender.x !== attacker.x) {
    if (lab) spawnCallout(state, hx, hy - 100, 'CROSS-UP!', '#c9a2ff', true);
    burstSparks(state, hx, hy, attacker.facing, '#c9a2ff', 10);
  }
  if (defender.prevState === 'recovery') {
    state.stats.punishes += 1;
    if (lab) {
      spawnCallout(state, hx, hy - 70, 'PUNISH!', '#7fe3ff', false);
      spawnCallout(state, hx, hy - 104, 'WHIFF PUNISHED · 3f INTO 8f RECOVERY', '#7fe3ff', false);
    }
  }
  if (defender.hp <= 0) {
    defender.ko = true;
    setState(defender, 'ko');
    burstRing(state, defender.x, defender.y - 70, '#e64848');
  }
}

export function testAttack(state, attacker, defender) {
  const move = attacker.moveDef;
  if (!move || attacker.state !== 'active' || attacker.hasHit) return;
  const box = attackBox(attacker, move);
  if (!box || !overlaps(box, hurtBox(defender))) return;
  attacker.hasHit = true;
  const counter = ['startup', 'active'].includes(defender.state);
  if (defender.state !== 'ko' && isGuarding(defender) && guardBlocks(defender, move)) {
    const res = applyBlock(state, attacker, defender, move);
    burstSparks(state, defender.x - defender.facing * 20, defender.y - 90, attacker.facing, '#7fe3ff', 8);
    state.hitstop = 4;
    if (res.guardBreak) {
      state.stats.guardBreaks = (state.stats.guardBreaks || 0) + 1;
      setState(defender, 'hitstun');
      defender.stateT = 0;
      defender.hitstunFrames = 45;
      if (state.mode === 'training' || state.showReach) spawnCallout(state, defender.x, defender.y - 170, 'GUARD BREAK!', '#e64848', true);
      burstRing(state, defender.x, defender.y - 90, '#e64848');
    } else if (res.just) spawnCallout(state, 640, 122, 'JUST GUARD! +4f', '#7fe3ff', false);
    else if (state.mode === 'training' || state.showReach) spawnCallout(state, defender.x, defender.y - 160, `BLOCK: ${defender.guardLow ? 'LOW' : 'HIGH'} · CHIP ${res.chip}`, '#9a8f7a', false);
    return;
  }
  if (move.type === 'throw') {
    if (defender.state === 'startup' && defender.move === 'THROW') {
      if (state.mode === 'training' || state.showReach) spawnCallout(state, defender.x, defender.y - 160, 'THROW TECH!', '#7fe3ff', true);
      state.stats.throwTechs += 1;
      setState(defender, 'idle');
      setState(attacker, 'idle');
      return;
    }
    if (!defender.onGround) return; // throws whiff on airborne foes
  }
  resolveHit(state, attacker, defender, move, counter);
}

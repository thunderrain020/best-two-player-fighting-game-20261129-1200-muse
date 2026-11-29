// Hit resolution: damage, counter hits, guard interaction, combos, hitstop,
// sparks and callouts. Called from combat.js during the active frames of a
// move and from projectile impacts.
import { FIELD } from '../core/config.js';
import { attackBox, hurtBox, overlaps } from '../entities/hitbox.js';
import { setState } from '../entities/fighter.js';
import { isGuarding, guardBlocks, applyBlock } from './guard.js';
import { addHeat } from './heat.js';
import { spawnCallout } from '../entities/callout.js';
import { burstSparks, burstDust, burstRing } from '../entities/particle.js';

export function resolveHit(state, attacker, defender, move, counter) {
  const dmg = Math.max(1, Math.round(move.dmg * attacker.mods.dmgMul * defender.mods.takenMul * (counter ? 1.25 : 1)));
  defender.hp = Math.max(0, defender.hp - dmg);
  defender.lastHitBy = move.name;
  if (move.type === 'throw') state.stats.throws += 1;
  addHeat(attacker, 5);
  addHeat(defender, 4);
  state.hitstop = move.hs + (counter ? 3 : 0);
  state.shake = Math.min(10, 4 + move.hs);
  defender.flash = 6;
  const hx = defender.x - defender.facing * 20;
  const hy = FIELD.groundY + defender.y - 90;
  burstSparks(state, hx, hy, attacker.facing, '#ffd76a', counter ? 14 : 9);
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
  attacker.combo = defender.comboTimer > 0 ? attacker.combo + 1 : 1;
  attacker.comboTimer = 90;
  state.stats.maxCombo = Math.max(state.stats.maxCombo, attacker.combo);
  if (attacker.combo >= 5) spawnCallout(state, attacker.x, attacker.y - 170, `${attacker.combo}-HIT!`, '#f2c94c', false);
  if (counter) spawnCallout(state, hx, hy - 40, 'COUNTER!', '#ff8a3c', true);
  if (defender.prevState === 'recovery') {
    state.stats.punishes += 1;
    spawnCallout(state, hx, hy - 70, 'PUNISH!', '#7fe3ff', false);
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
    if (res.just) spawnCallout(state, defender.x, defender.y - 170, 'JUST GUARD! +4f', '#7fe3ff', true);
    else spawnCallout(state, defender.x, defender.y - 160, `BLOCK ${res.chip}`, '#9a8f7a', false);
    return;
  }
  if (move.type === 'throw') {
    if (defender.state === 'startup' && defender.move === 'THROW') {
      spawnCallout(state, defender.x, defender.y - 160, 'THROW TECH!', '#7fe3ff', true);
      state.stats.throwTechs += 1;
      setState(defender, 'idle');
      setState(attacker, 'idle');
      return;
    }
    if (!defender.onGround) return; // throws whiff on airborne foes
  }
  resolveHit(state, attacker, defender, move, counter);
}

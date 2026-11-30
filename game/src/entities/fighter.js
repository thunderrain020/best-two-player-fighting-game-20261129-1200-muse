// One fighter's live state. The state machine:
// IDLE / WALK / CROUCH / JUMP / DASH / STARTUP / ACTIVE / RECOVERY /
// HITSTUN / BLOCKSTUN / KNOCKDOWN / KO / WIN. stateT counts frames in state.
import { MAX_HP } from '../core/config.js';
import { createBuffer } from '../systems/buffer.js';
export function createFighter(def, side, x) {
  return {
    def, side, x, y: 0, vx: 0, vy: 0, facing: side === 0 ? 1 : -1,
    hp: def.hp, maxHp: def.hp, state: 'idle', stateT: 0,
    move: null, moveT: 0, moveDef: null, hasHit: false,
    onGround: true, guard: false, guardLow: false, justGuardT: 0,
    heat: 0, flash: 0, ko: false, wins: 0,
    guardPts: 100, comboDmg: 0,
    walkPhase: 0, airDashUsed: false, throwTech: false,
    buffer: createBuffer(), wasGuarding: false, dashDir: 1,
    mods: { dmgMul: 1, speedMul: 1, hpAdd: 0, heatMul: 1, chipMul: 1, takenMul: 1, cancelAdd: 0 },
    relics: [], combo: 0, comboTimer: 0, lastHitBy: null,
  };
}
export function resetFighter(f, x) {
  f.x = x; f.y = 0; f.vx = 0; f.vy = 0;
  f.facing = f.side === 0 ? 1 : -1;
  f.hp = f.maxHp; f.state = 'idle'; f.stateT = 0;
  f.move = null; f.moveT = 0; f.moveDef = null; f.hasHit = false;
  f.onGround = true; f.guard = false; f.guardLow = false; f.justGuardT = 0;
  f.heat = 0; f.flash = 0; f.ko = false; f.combo = 0; f.comboTimer = 0;
  f.guardPts = 100; f.comboDmg = 0;
}
export function setState(f, state) {
  f.state = state; f.stateT = 0;
}
export function canAct(f) {
  return ['idle', 'walk', 'crouch'].includes(f.state) && !f.ko;
}
export function isAttacking(f) {
  return ['startup', 'active', 'recovery'].includes(f.state);
}
export function isStunned(f) {
  return ['hitstun', 'blockstun', 'knockdown', 'ko'].includes(f.state);
}
export function heightOf(f) {
  if (f.state === 'crouch') return Math.round(f.def.height * 0.65);
  if (f.state === 'knockdown' || f.state === 'ko') return 44;
  return f.def.height;
}

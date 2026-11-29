// Guard, just-guard, chip damage and the Guard-Break gauge. A guarding
// fighter blocks mid and high attacks while standing, low attacks while
// crouching; overheads beat crouch guard. Guarding within 4 frames of
// impact is a Just Guard: +4 frame advantage, a spark burst, and no chip.
// Blocking chips the Guard Gauge (100 pts); when it empties the guard
// breaks into a long stagger. The gauge refills slowly while not blocking.
import { CHIP_RATE } from '../core/config.js';
import { setState } from '../entities/fighter.js';
export const GUARD_MAX = 100;
export function isGuarding(f, foe) {
  if (!f.guard || f.state === 'ko') return false;
  // Holding back (away from foe) counts as guard; the T/U key is a guard hold.
  return true;
}
export function guardBlocks(f, move) {
  if (move.type === 'throw') return false;
  if (move.type === 'overhead') return !f.guardLow;
  if (move.type === 'low') return f.guardLow;
  return true; // mid: blocked by either guard
}
export function tryJustGuard(f) {
  return f.justGuardT > 0;
}
export function applyBlock(state, attacker, defender, move) {
  const chip = Math.round(move.dmg * CHIP_RATE * defender.mods.chipMul);
  const just = tryJustGuard(defender);
  if (just) {
    setState(defender, 'idle');
    defender.justGuardT = 0;
    state.stats.justGuards += 1;
    defender.heat = Math.min(100, defender.heat + 6);
    return { blocked: true, just: true, chip: 0, adv: 4, guardBreak: false };
  }
  defender.hp = Math.max(1, defender.hp - chip);
  defender.guardPts = Math.max(0, (defender.guardPts ?? GUARD_MAX) - Math.round(move.dmg * 0.5));
  defender.heat = Math.min(100, defender.heat + 3);
  attacker.heat = Math.min(100, attacker.heat + 2);
  if (defender.guardPts <= 0) {
    defender.guardPts = 40; // partial refill after the break
    return { blocked: true, just: false, chip, adv: -move.bstun, guardBreak: true };
  }
  setState(defender, 'blockstun');
  defender.stateT = 0;
  defender.blockstunFrames = move.bstun;
  return { blocked: true, just: false, chip, adv: -move.bstun, guardBreak: false };
}

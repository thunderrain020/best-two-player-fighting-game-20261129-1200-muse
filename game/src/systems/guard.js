// Guard, just-guard and chip damage. A guarding fighter blocks mid and high
// attacks while standing, low attacks while crouching; overheads beat crouch
// guard. Guarding within 4 frames of impact is a Just Guard: +4 frame
// advantage, a spark burst, and no chip.
import { CHIP_RATE } from '../core/config.js';
import { setState } from '../entities/fighter.js';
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
    return { blocked: true, just: true, chip: 0, adv: 4 };
  }
  defender.hp = Math.max(1, defender.hp - chip);
  setState(defender, 'blockstun');
  defender.stateT = 0;
  defender.blockstunFrames = move.bstun;
  defender.heat = Math.min(100, defender.heat + 3);
  attacker.heat = Math.min(100, attacker.heat + 2);
  return { blocked: true, just: false, chip, adv: -move.bstun };
}

// 3-tier AI: Calm (slow, readable, mostly walks and jabs), Standard
// (spacing, anti-air, blocks and punishes), Hard (punish windows, combo
// confirms, just-guards and mix-ups). Same interface as keyboard intent.
import { moveFor } from '../data/moves.js';
function baseIntent() {
  return { dir: 0, jump: false, crouch: false, guard: false, light: false, heavy: false, special: false, throw: false, dash: false, heat: false, super: false };
}
export function decideAI(state, self, foe, rng, frame) {
  const intent = baseIntent();
  const diff = state.difficulty;
  const react = diff === 'calm' ? 26 : diff === 'standard' ? 14 : 7;
  if (frame % react !== 0) return intent;
  const dist = Math.abs(foe.x - self.x);
  const toward = foe.x > self.x ? 1 : -1;
  const foeAttacking = ['startup', 'active'].includes(foe.state);
  const foeRecovering = foe.state === 'recovery';
  const roll = rng();
  // Defense first: block an incoming attack, anti-air a jump-in.
  if (foeAttacking && dist < 190 && roll < (diff === 'hard' ? 0.75 : diff === 'standard' ? 0.55 : 0.3)) {
    intent.guard = true;
    if (diff === 'hard' && roll < 0.2) intent.light = false;
    return intent;
  }
  if (!foe.onGround && dist < 150 && diff !== 'calm') {
    intent.special = true; // anti-air rising strike
    return intent;
  }
  // Punish a whiffed heavy.
  if (foeRecovering && dist < 130 && roll < (diff === 'hard' ? 0.8 : 0.45)) {
    intent.heavy = true;
    return intent;
  }
  // Spacing: close in when far, hold mid-range when close.
  if (dist > 260) {
    intent.dir = toward;
    if (roll < 0.25 && diff !== 'calm') intent.dash = true;
    if (roll < 0.12) intent.special = true; // poke projectile from range
    return intent;
  }
  if (dist > 120) { intent.dir = toward; return intent; }
  // In range: mix light / heavy / throw / special.
  if (roll < 0.42) intent.light = true;
  else if (roll < 0.62) intent.heavy = true;
  else if (roll < 0.74) intent.special = true;
  else if (roll < 0.82 && dist < 70) intent.throw = true;
  else if (roll < 0.88) intent.crouch = true;
  else if (roll < 0.94) { intent.jump = true; intent.dir = toward; }
  else intent.guard = true;
  // Spend heat when it is full and the foe is open.
  if (self.heat >= 67 && foeRecovering && roll < 0.5) intent.super = true;
  else if (self.heat >= 34 && foeRecovering && roll < 0.3) intent.heat = true;
  return intent;
}
export function moveNameFor(fighterId, moveId) {
  const m = moveFor(fighterId, moveId);
  return m ? m.name : moveId;
}

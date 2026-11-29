// One fixed 60 Hz step of the match. main.js owns the rAF loop and calls
// this when the screen is PLAY. Order per step: intents -> buffers -> AI ->
// physics -> combat -> projectiles -> particles -> callouts.
import { STEP } from './config.js';
import { intentP1, intentP2 } from './input.js';
import { decideAI } from '../systems/ai.js';
import { applyIntent } from '../systems/combat.js';
import { stepPhysics } from '../systems/physics.js';
import { stepCombat } from '../systems/combat.js';
import { stepProjectiles } from '../entities/projectile.js';
import { stepParticles } from '../entities/particle.js';
import { stepCallouts } from '../entities/callout.js';

export function stepMatch(state, input) {
  if (state.hitstop > 0) { state.hitstop -= 1; return; }
  const i1 = intentP1(input);
  const i2 = state.mode === 'versus' ? intentP2(input) : decideAI(state, state.p2, state.p1, state.rng, state.frame);
  applyIntent(state, state.p1, i1, state.frame);
  applyIntent(state, state.p2, i2, state.frame);
  stepPhysics(state, STEP);
  stepCombat(state, STEP);
  stepProjectiles(state, STEP);
  stepParticles(state, STEP);
  stepCallouts(state);
  if (state.shake > 0) state.shake = Math.max(0, state.shake - 0.6);
  state.frame += 1;
}
export function stepAmbient(state, dt) {
  // Title-screen backdrop drift: particles and callouts only, no fighting.
  stepParticles(state, dt);
  stepCallouts(state);
  state.frame += 1;
}

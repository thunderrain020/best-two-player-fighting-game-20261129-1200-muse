// Movement, gravity, pushbox separation and corner clamps. Fighters stand on
// y = ground (feet). Facing always points at the opponent while both are free.
import { FIELD, GRAVITY, STAGE_MIN_X, STAGE_MAX_X } from '../core/config.js';
import { pushBox, overlaps } from '../entities/hitbox.js';
import { setState } from '../entities/fighter.js';
export function stepPhysics(state, dt) {
  const [a, b] = [state.p1, state.p2];
  for (const f of [a, b]) {
    if (f.state === 'ko') continue;
    // Gravity and landing.
    if (!f.onGround) {
      f.vy += GRAVITY * dt;
      f.y += f.vy * dt;
      if (f.y >= 0) {
        f.y = 0; f.vy = 0; f.onGround = true;
        if (f.state === 'jump') setState(f, 'idle');
      }
    }
    // Horizontal motion from velocity (walk / dash / knockback).
    f.x += f.vx * dt;
    f.x = Math.max(STAGE_MIN_X, Math.min(STAGE_MAX_X, f.x));
    // Knockback decays when the fighter is not driving forward.
    if (f.state !== 'walk' && f.state !== 'dash') f.vx *= 0.86;
    // Walk-phase animation clock.
    if (f.state === 'walk') f.walkPhase += dt * 11;
  }
  // Facing: always toward the opponent when free to act.
  for (const f of [a, b]) {
    const foe = f === a ? b : a;
    if (['idle', 'walk', 'crouch'].includes(f.state)) f.facing = foe.x >= f.x ? 1 : -1;
  }
  // Pushbox separation: fighters cannot pass through each other on the ground.
  if (a.onGround && b.onGround) {
    const pa = pushBox(a);
    const pb = pushBox(b);
    if (overlaps(pa, pb)) {
      const mid = (a.x + b.x) / 2;
      const push = 24;
      if (a.x <= b.x) { a.x = Math.max(STAGE_MIN_X, mid - push); b.x = Math.min(STAGE_MAX_X, mid + push); }
      else { b.x = Math.max(STAGE_MIN_X, mid - push); a.x = Math.min(STAGE_MAX_X, mid + push); }
    }
  }
}
export function groundY() {
  return FIELD.groundY;
}

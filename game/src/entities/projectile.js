// Projectiles: ember traps, bell tolls and lantern tosses. A projectile flies
// straight, lives a fixed number of frames, and hits once.
export function createProjectile(owner, move, x, y, dir) {
  return {
    owner, moveId: move ? move.name : 'Bolt', x, y, vx: dir * 520, dir,
    dmg: move ? move.dmg : 60, life: 150, active: true, hitDone: false,
    color: owner.def.accent, radius: 13,
  };
}
export function stepProjectiles(state, dt) {
  for (const p of state.projectiles) {
    if (!p.active) continue;
    p.x += p.vx * dt;
    p.life -= 1;
    if (p.life <= 0 || p.x < 20 || p.x > 1260) p.active = false;
  }
  state.projectiles = state.projectiles.filter((p) => p.active);
}
export function spawnProjectile(state, fighter, move) {
  const y = fighter.y - 96;
  const x = fighter.x + fighter.facing * 44;
  state.projectiles.push(createProjectile(fighter, move, x, y, fighter.facing));
}

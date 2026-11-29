// Particles: hit sparks, dust puffs, embers, petals, shockwave rings. Pooled
// lightly; the array is rebuilt each frame from live entries only.
export function spawnParticle(state, p) {
  state.particles.push({
    x: p.x, y: p.y, vx: p.vx || 0, vy: p.vy || 0,
    life: p.life || 24, maxLife: p.life || 24,
    size: p.size || 4, color: p.color || '#ffd76a',
    kind: p.kind || 'spark', grav: p.grav || 0,
  });
}
export function burstSparks(state, x, y, dir, color, n) {
  for (let i = 0; i < n; i += 1) {
    const a = (Math.random() - 0.5) * Math.PI * 1.6 + (dir >= 0 ? 0 : Math.PI);
    const sp = 120 + Math.random() * 260;
    spawnParticle(state, {
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      life: 14 + Math.random() * 12, size: 3 + Math.random() * 4,
      color, kind: 'spark', grav: 500,
    });
  }
}
export function burstDust(state, x, y, n) {
  for (let i = 0; i < n; i += 1) {
    spawnParticle(state, {
      x: x + (Math.random() - 0.5) * 30, y: y - Math.random() * 6,
      vx: (Math.random() - 0.5) * 90, vy: -20 - Math.random() * 50,
      life: 18 + Math.random() * 10, size: 5 + Math.random() * 6,
      color: '#cbb98f', kind: 'dust',
    });
  }
}
export function burstRing(state, x, y, color) {
  spawnParticle(state, { x, y, life: 16, size: 10, color, kind: 'ring' });
}
// Multi-layered directional impact burst: white-hot core, shockwave ring,
// radiating gold/crimson spikes and directional ember streaks.
export function burstImpact(state, x, y, dir, color, n) {
  spawnParticle(state, { x, y, life: 10, size: 26, color, kind: 'core' });
  burstRing(state, x, y, color);
  for (let i = 0; i < n; i += 1) {
    const a = (Math.random() - 0.5) * Math.PI * 1.4 + (dir >= 0 ? 0 : Math.PI);
    const sp = 200 + Math.random() * 320;
    spawnParticle(state, {
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      life: 12 + Math.random() * 10, size: 4 + Math.random() * 3,
      color: i % 3 === 0 ? '#ff5a3c' : color, kind: 'streak', grav: 420,
    });
  }
  burstSparks(state, x, y, dir, '#ffffff', Math.ceil(n / 2));
}
export function stepParticles(state, dt) {
  for (const p of state.particles) {
    p.life -= 1;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += p.grav * dt;
    if (p.kind === 'ring') p.size += 260 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
}

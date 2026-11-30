// Floating diegetic callouts: COUNTER!, PUNISH!, JUST GUARD!, K.O.! —
// world-space text that rises and fades over ~50 frames. size is the world
// font size (default 44 big / 28 small); staged shots pass explicit sizes
// so callouts sit on the upper-HUD edges without colliding.
export function spawnCallout(state, x, y, text, color, big, size) {
  state.callouts.push({ x, y, text, color: color || '#ffd76a', life: 52, big: !!big, size: size || 0 });
}
export function stepCallouts(state) {
  for (const c of state.callouts) {
    c.life -= 1;
    c.y -= 0.7;
  }
  state.callouts = state.callouts.filter((c) => c.life > 0);
}
export function frameAdvantageText(adv) {
  if (adv > 0) return `+${adv}f`;
  if (adv < 0) return `${adv}f`;
  return '0f';
}

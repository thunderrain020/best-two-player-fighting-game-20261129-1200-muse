// Camera: screen shake that decays, plus a slow push-in on the KO slow-mo.
// The playfield is fixed 1280x720; the camera only offsets it.
export function cameraOffset(state) {
  const s = state.shake || 0;
  if (s <= 0.2) return { x: 0, y: 0 };
  const a = state.frame * 1.7;
  return { x: Math.cos(a) * s, y: Math.sin(a * 1.3) * s * 0.6 };
}
export function zoomFor(state) {
  if (state.phase === 'end' && state.slowmo > 0) return 1.04;
  return 1;
}

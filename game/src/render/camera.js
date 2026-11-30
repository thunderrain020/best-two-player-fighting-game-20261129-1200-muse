// Camera: screen shake that decays, plus a slow push-in on the KO slow-mo.
// The playfield is fixed 1280x720; the camera only offsets it.
export function cameraOffset(state) {
  const s = state.shake || 0;
  if (s <= 0.2) return { x: 0, y: 0 };
  const a = state.frame * 1.7;
  return { x: Math.cos(a) * s, y: Math.sin(a * 1.3) * s * 0.6 };
}
export function zoomFor(state) {
  return 1.18; // fixed zoom — fighters fill the frame, sky cropped
}

// World Y the camera centres on: 370.5 puts the floor (groundY 612) at
// screen y=645, the bottom of the combat band, so a >=396px fighter's head
// clears the HUD and the band y=160..645 stays the fighters' own.
// Draft staging keeps the default; KO staging overrides state.camFocus
// to 344 so the ledger clears Sora's hat.
export function focusY(state) { return state.camFocus ?? 370.5; }

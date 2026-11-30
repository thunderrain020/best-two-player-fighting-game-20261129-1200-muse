// Camera: screen shake that decays, plus a slow push-in on the KO slow-mo.
// Fixed 1.18x zoom — fighters fill the frame, sky cropped. focusY is the
// world Y the camera centres on: 378 puts the floor (groundY 612) at screen
// y=636, so a >=396px fighter's head clears the HUD and the combat band
// y=160..645 stays the fighters' own. Draft/KO staging overrides
// state.camFocus (draft keeps 378; KO uses 344 so the ledger clears Sora's hat).
export function cameraOffset(state) {
  const s = state.shake || 0;
  if (s <= 0.2) return { x: 0, y: 0 };
  const a = state.frame * 1.7;
  return { x: Math.cos(a) * s, y: Math.sin(a * 1.3) * s * 0.6 };
}
export function zoomFor(state) {
  return 1.18;
}
export function focusY(state) { return state.camFocus ?? 378; }

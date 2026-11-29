// localStorage persistence: 3 save slots plus unlocked feats and wardrobe.
// Everything is guarded: storage can be off (private windows) and the game
// must still play.
const SLOTS_KEY = 'anvil-silk.slots.v1';
const FEATS_KEY = 'anvil-silk.feats.v1';
export function loadSlots() {
  try {
    const raw = window.localStorage.getItem(SLOTS_KEY);
    if (!raw) return [null, null, null];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [null, null, null];
  } catch { return [null, null, null]; }
}
export function saveSlots(slots) {
  try { window.localStorage.setItem(SLOTS_KEY, JSON.stringify(slots)); } catch { /* off */ }
}
export function loadFeats() {
  try {
    const raw = window.localStorage.getItem(FEATS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
export function saveFeats(feats) {
  try { window.localStorage.setItem(FEATS_KEY, JSON.stringify(feats)); } catch { /* off */ }
}
export function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

// Meta-progression: 3 save slots, the Arcade ladder (6 stages + bosses),
// Endless Gauntlet waves, wardrobe unlocks and per-stage stars.
import { loadSlots, saveSlots } from '../core/storage.js';
import { BOSSES } from '../data/bosses.js';
export function newProgress() {
  return {
    slots: loadSlots(),
    slot: 0,
    ladderStage: 0,
    endlessWave: 0,
    stars: {},
    wardrobe: [],
    arcadeWins: 0,
  };
}
export function saveProgress(state) {
  const slots = loadSlots();
  const slot = slots[state.progress.slot] || { score: 0, wins: 0, stars: 0 };
  slot.score = state.score;
  slot.wins = (slot.wins || 0) + state.p1.wins;
  slot.stars = Object.keys(state.progress.stars).length;
  slot.difficulty = state.difficulty;
  slot.time = Date.now();
  slots[state.progress.slot] = slot;
  saveSlots(slots);
  state.progress.slots = slots;
}
export function nextArcadeOpponent(state) {
  const stage = state.progress.ladderStage;
  if (stage === 2) return BOSSES[0];
  if (stage === 4) return BOSSES[1];
  if (stage === 5) return BOSSES[2];
  return null;
}
export function advanceLadder(state, won) {
  if (!won) return;
  state.progress.ladderStage += 1;
  state.progress.arcadeWins += 1;
  const stars = checkGoalsCount(state);
  state.progress.stars[`s${state.progress.ladderStage}`] = Math.max(1, stars);
  if (state.progress.ladderStage >= 6) state.stats.arcadeCleared = true;
}
function checkGoalsCount(state) {
  return state.goals.filter((g) => g.done).length;
}
export function awardWardrobe(state, item) {
  if (!state.progress.wardrobe.includes(item)) state.progress.wardrobe.push(item);
}

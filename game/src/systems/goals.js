// Per-stage GOALS checklists and feat unlocking. Goals are 2-of-3 per stage;
// feats unlock once, ever, and are recorded in the save data.
import { FEATS } from '../data/feats.js';
const GOAL_POOL = [
  { id: 'g-combo5', text: 'Land a 5-hit combo' },
  { id: 'g-justguard', text: 'Just-guard once' },
  { id: 'g-punish', text: 'Punish an unsafe heavy' },
  { id: 'g-clean', text: 'Win a round taking no damage' },
  { id: 'g-super', text: 'Finish a round with a Super' },
  { id: 'g-throw', text: 'Land 2 throws' },
  { id: 'g-heat', text: 'Spend a full Heat tier' },
  { id: 'g-comeback', text: 'Win from under 20% HP' },
];
export function buildGoals(stageIndex) {
  const a = GOAL_POOL[stageIndex % GOAL_POOL.length];
  const b = GOAL_POOL[(stageIndex + 3) % GOAL_POOL.length];
  const c = GOAL_POOL[(stageIndex + 5) % GOAL_POOL.length];
  return [a, b, c].map((g) => ({ ...g, done: false }));
}
export function checkGoals(state) {
  const s = state.stats;
  const done = new Set();
  if (s.maxCombo >= 5) done.add('g-combo5');
  if (s.justGuards >= 1) done.add('g-justguard');
  if (s.punishes >= 1) done.add('g-punish');
  if (s.perfectRound) done.add('g-clean');
  if (s.superFinish) done.add('g-super');
  if (s.throws >= 2) done.add('g-throw');
  if (s.heatSpent) done.add('g-heat');
  if (s.comeback) done.add('g-comeback');
  for (const g of state.goals) if (done.has(g.id)) g.done = true;
  return state.goals.filter((g) => g.done).length;
}
export function checkFeats(state) {
  const s = state.stats;
  const unlocked = [];
  const have = (id) => state.featsUnlocked.includes(id);
  const grant = (id) => { if (!have(id) && FEATS.find((f) => f.id === id)) { state.featsUnlocked.push(id); unlocked.push(id); } };
  if (s.roundsWon >= 1) grant('first-blood');
  if (s.cleanSweep) grant('clean-sweep');
  if (s.maxCombo >= 5) grant('combo-5');
  if (s.maxCombo >= 8) grant('combo-8');
  if (s.justGuards >= 1) grant('just-guard');
  if (s.justGuards >= 3) grant('just-guard-3');
  if (s.punishes >= 1) grant('punish');
  if (s.punishes >= 3) grant('punish-3');
  if (s.comeback) grant('comeback');
  if (s.perfectRound) grant('perfect');
  if (s.superFinish) grant('super-finish');
  if (s.heatSpent) grant('heat-burst');
  if (s.throwTechs >= 1) grant('throw-tech');
  if (s.bossBeaten) grant('boss-slayer');
  if (s.arcadeCleared) grant('arcade-clear');
  if (s.endlessWave >= 5) grant('endless-5');
  return unlocked;
}

// Pick-1-of-3 Relic Draft with a reroll economy. Between Arcade / Gauntlet
// bouts the player drafts one relic; rerolls cost 1 (max 2 per draft).
import { RELICS } from '../data/relics.js';
import { shuffle } from '../core/rng.js';
import { setBonusText } from '../data/sets.js';
export function rollDraft(rng, ownedIds, n) {
  // One relic from each of the 3 sets, so the 3 draft cards never repeat
  // a guild label (the old shuffle-then-slice could offer two Silkwind
  // cards, e.g. Feather Step + Dancer Sash, with the same label twice).
  const bySet = {};
  for (const r of RELICS) {
    if (ownedIds.includes(r.id)) continue;
    (bySet[r.set] = bySet[r.set] || []).push(r);
  }
  const sets = shuffle(rng, Object.keys(bySet));
  const picks = [];
  for (const s of sets) {
    if (picks.length >= (n || 3)) break;
    const pool = shuffle(rng, bySet[s]);
    if (pool.length) picks.push(pool[0]);
  }
  return picks;
}
export function applyRelicTo(state, side, relic) {
  const f = side === 0 ? state.p1 : state.p2;
  f.relics.push(relic);
  state.draft.rerolls = 0;
  recomputeMods(state, f);
}
export function recomputeMods(state, f) {
  const m = { dmg: 0, speed: 0, hp: 0, heat: 0, guard: 0, armor: 0, cancel: 0 };
  for (const r of f.relics) for (const k of Object.keys(m)) if (r.mods[k]) m[k] += r.mods[k];
  const counts = {};
  for (const r of f.relics) counts[r.set] = (counts[r.set] || 0) + 1;
  for (const [set, n] of Object.entries(counts)) {
    if (n >= 2) { m.hp += 60; m.guard -= 0.5; }
    if (n >= 3) { m.dmg += 0.1; m.speed += 0.1; m.heat += 0.25; }
  }
  f.mods = {
    dmgMul: 1 + m.dmg,
    speedMul: 1 + m.speed,
    hpAdd: m.hp,
    heatMul: 1 + m.heat,
    chipMul: Math.max(0.1, 1 + m.guard),
    takenMul: Math.max(0.7, 1 + m.armor),
    cancelAdd: m.cancel,
  };
  f.maxHp = f.def.hp + m.hp;
  f.hp = Math.min(f.maxHp, f.hp + m.hp);
}
export function draftSetLines(state, side) {
  const f = side === 0 ? state.p1 : state.p2;
  return setBonusText(f.relics);
}

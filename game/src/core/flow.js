// Screen flow: starting a fight, match-over bookkeeping, and every button
// action from the overlays (mode, difficulty, slots, picks, draft, routes).
import { setArena, resetMatch } from './state.js';
import { startRound } from '../systems/rounds.js';
import { rollDraft, applyRelicTo } from '../systems/draft.js';
import { checkGoals, checkFeats } from '../systems/goals.js';
import { saveProgress, advanceLadder, nextArcadeOpponent } from '../systems/progression.js';
import { sfx } from './audio.js';
import { saveFeats } from './storage.js';
import { FIGHTERS, FIGHTER_BY_ID } from '../data/fighters.js';
import { createFighter } from '../entities/fighter.js';

export function startFight(state) {
  sfx.unlock();
  const p1d = FIGHTERS[state.selP1];
  const p2d = state.mode === 'arcade' || state.mode === 'endless'
    ? FIGHTERS[(state.progress.ladderStage + 1) % FIGHTERS.length]
    : FIGHTERS[state.selP2];
  state.p1 = createFighter(FIGHTER_BY_ID[p1d.id], 0, 440);
  state.p2 = createFighter(FIGHTER_BY_ID[p2d.id], 1, 840);
  if (state.mode === 'arcade' || state.mode === 'endless') {
    for (const r of state.savedRelics || []) state.p1.relics.push(r);
  }
  const boss = nextArcadeOpponent(state);
  if (boss && state.mode === 'arcade') {
    state.boss = boss;
    state.p2 = createFighter(FIGHTER_BY_ID[boss.fighterId], 1, 840);
    state.p2.maxHp = Math.round(state.p2.def.hp * boss.hpMul);
    state.p2.hp = state.p2.maxHp;
  }
  setArena(state, state.selArena);
  resetMatch(state);
  state.roundCounted = false;
  state.prevWins = { p1: 0, p2: 0 };
  startRound(state);
  state.screen = 'play';
}
export function onMatchOver(state) {
  const winner = state.p1.wins > state.p2.wins ? state.p1 : state.p2;
  const loser = winner === state.p1 ? state.p2 : state.p1;
  state.winner = winner;
  state.stats.cleanSweep = winner.wins === 2 && loser.wins === 0;
  checkGoals(state);
  if (checkFeats(state).length) saveFeats(state.featsUnlocked);
  saveProgress(state);
  if (state.mode === 'arcade' && winner === state.p1) {
    state.savedRelics = state.p1.relics.slice();
    advanceLadder(state, true);
  }
  state.screen = 'result';
  if (winner === state.p1) sfx.fanfare(); else sfx.ko();
}
export function handleAction(state, action) {
  if (!action) return;
  sfx.select();
  if (action === 'title') { state.screen = 'title'; state.overlay = null; return; }
  if (action === 'close-codex' || action === 'close-feats') { state.overlay = null; return; }
  if (action.startsWith('mode:')) { state.mode = action.slice(5); state.screen = 'select'; return; }
  if (action.startsWith('diff:')) { state.difficulty = action.slice(5); return; }
  if (action.startsWith('slot:')) { state.progress.slot = Number(action.slice(5)); return; }
  if (action.startsWith('pick:')) {
    const [, side, idx] = action.split(':');
    if (side === '0') state.selP1 = Number(idx); else state.selP2 = Number(idx);
    return;
  }
  if (action.startsWith('arena:')) { state.selArena = Number(action.slice(6)); return; }
  if (action === 'fight') { startFight(state); return; }
  if (action.startsWith('draft:')) {
    const choice = state.draftChoices[Number(action.slice(6))];
    if (choice) {
      applyRelicTo(state, 0, choice);
      state.savedRelics = state.p1.relics.slice();
      state.draftChoices = null;
      startFight(state);
    }
    return;
  }
  if (action === 'reroll') {
    if ((state.draft.rerolls || 0) < 2) {
      state.draft.rerolls += 1;
      state.draftChoices = rollDraft(state.rng, state.p1.relics.map((r) => r.id), 3);
      sfx.draft();
    }
    return;
  }
  if (action === 'rematch') { startFight(state); return; }
  if (action === 'change') { state.screen = 'select'; return; }
  if (action === 'route-safe' || action === 'route-risky') {
    state.route = action === 'route-safe' ? 'SAFE' : 'RISKY';
    if (action === 'route-risky') state.p1.heat = 100;
    else state.p1.hp = state.p1.maxHp;
    startFight(state);
  }
}

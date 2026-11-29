// The whole match state in one object. Screens: title, select, play, draft,
// paused, result. Created once per boot; stageShot re-stages it per shot.
import { FIELD, ROUND_TIME, STEP, SCREENS, MODES } from './config.js';
import { createRandom } from './rng.js';
import { createFighter } from '../entities/fighter.js';
import { FIGHTER_BY_ID } from '../data/fighters.js';
import { ARENA_BY_ID, arenaAt } from '../data/arenas.js';
import { layoutProps } from '../data/props.js';
import { buildGoals } from '../systems/goals.js';
import { newProgress } from '../systems/progression.js';

export function createState(opts) {
  const seed = opts.seed ?? 1234;
  const rng = createRandom(seed);
  const p1 = createFighter(FIGHTER_BY_ID[opts.p1Id || 'sora'], 0, 440);
  const p2 = createFighter(FIGHTER_BY_ID[opts.p2Id || 'kaelen'], 1, 840);
  const arena = ARENA_BY_ID[opts.arenaId || 'wharf'];
  const state = {
    screen: SCREENS.TITLE,
    mode: opts.mode || MODES.VERSUS,
    difficulty: opts.difficulty || 'standard',
    seed, rng, frame: 0,
    arena, arenaIndex: opts.arenaIndex || 0,
    props: layoutProps(arena, createRandom(seed + 7)),
    p1, p2,
    timerFrames: Math.round(ROUND_TIME / STEP),
    round: 1,
    phase: 'intro', phaseT: 0,
    hitstop: 0, shake: 0, slowmo: 0,
    matchOver: false, winner: null,
    particles: [], projectiles: [], callouts: [], events: [],
    goals: buildGoals(opts.arenaIndex || 0),
    featsUnlocked: [],
    draft: { choices: [], rerolls: 0 },
    draftChoices: null, draftCompact: false,
    showReach: false, showReachArc: false, showDraft: false, showResultStrip: false,
    lastImpact: null, trainingDummy: null,
    score: 0,
    stats: {
      maxCombo: 0, punishes: 0, justGuards: 0, throwTechs: 0, throws: 0,
      counters: 0, guardBreaks: 0,
      kos: 0, roundsWon: 0, cleanSweep: false, perfectRound: false,
      superFinish: false, heatSpent: false, comeback: false,
      bossBeaten: false, arcadeCleared: false, endlessWave: 0, totalDmg: 0,
    },
    progress: newProgress(),
    boss: null, route: null,
    selP1: 0, selP2: 1, selArena: 0,
    titleChoice: 0, pausedChoice: 0,
    time: 0,
  };
  return state;
}
export function setArena(state, index) {
  state.arenaIndex = index;
  state.arena = arenaAt(index);
  state.props = layoutProps(state.arena, createRandom(state.seed + 7 + index));
  state.goals = buildGoals(index);
}
export function resetMatch(state) {
  state.p1.wins = 0; state.p2.wins = 0;
  state.round = 1;
  state.matchOver = false; state.winner = null;
  state.score = 0;
  state.stats = {
    maxCombo: 0, punishes: 0, justGuards: 0, throwTechs: 0, throws: 0,
    counters: 0, guardBreaks: 0,
    kos: 0, roundsWon: 0, cleanSweep: false, perfectRound: false,
    superFinish: false, heatSpent: false, comeback: false,
    bossBeaten: false, arcadeCleared: false, endlessWave: 0, totalDmg: 0,
  };
}

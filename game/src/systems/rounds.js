// Round setup and teardown: positioning, timer reset, round-win pips,
// KO slow-mo and the match-end flag.
import { STEP, ROUND_TIME } from '../core/config.js';
import { setState } from '../entities/fighter.js';
import { spawnCallout } from '../entities/callout.js';

export function startRound(state) {
  const { p1, p2 } = state;
  p1.x = 440; p2.x = 840;
  p1.y = 0; p2.y = 0; p1.vx = 0; p2.vx = 0;
  for (const f of [p1, p2]) {
    f.hp = f.maxHp; f.ko = false; f.heat = 0;
    f.move = null; f.moveDef = null; f.combo = 0; f.comboTimer = 0;
    f.guardPts = 100; f.comboDmg = 0;
    setState(f, 'idle');
  }
  state.timerFrames = Math.round(ROUND_TIME / STEP);
  state.phase = 'intro';
  state.phaseT = 0;
  state.projectiles = [];
}

export function endRound(state, winner) {
  state.phase = 'end';
  state.phaseT = 0;
  state.slowmo = 45;
  if (winner) {
    winner.wins += 1;
    setState(winner, 'win');
    spawnCallout(state, winner.x, winner.y - 190, winner.side === 0 ? 'P1 WINS' : 'P2 WINS', '#f2c94c', true);
  }
  const loser = winner === state.p1 ? state.p2 : state.p1;
  if (loser && loser.hp <= 0) state.stats.kos += 1;
}

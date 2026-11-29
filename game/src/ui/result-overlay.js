// Match result: winner banner, grade medallion, compact summary strip
// (feats, punish / block stats, max combo) and the next-step buttons. In
// Arcade the route fork appears: [Q] Safe / [E] Risky bounty bout.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY, FONT_NUM } from '../data/palette.js';
import { ARENAS } from '../data/arenas.js';
import { textCentered } from './pills.js';
export function gradeFor(state) {
  const s = state.stats;
  if (s.perfectRound || s.maxCombo >= 8) return 'S';
  if (s.maxCombo >= 5 || s.punishes >= 2) return 'A';
  if (s.maxCombo >= 3) return 'B';
  return 'C';
}
// Post-Match Combat Ledger for the KO screenshot: grade medallion + the
// full bout ledger (damage, max combo, counters, guard breaks, just guards,
// punishes, throw techs, feats), framed cleanly without hiding the fighters.
export function drawSummaryStrip(ctx, state) {
  const grade = gradeFor(state);
  const s = state.stats;
  const dmg = (s.totalDmg || 0).toLocaleString('en-US');
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(320, 118, 640, 96, 10); ctx.fill();
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f2c94c';
  ctx.beginPath(); ctx.arc(352, 166, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241d18';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(grade, 352, 167);
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('POST-MATCH COMBAT LEDGER', 660, 138);
  ctx.fillStyle = '#f3ead2';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`DMG ${dmg}  ·  MAX COMBO ${s.maxCombo}  ·  COUNTERS ${s.counters || 0}  ·  GUARD BREAKS ${s.guardBreaks || 0}`, 660, 162);
  ctx.fillStyle = '#f3ead2';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`JUST GUARDS ${s.justGuards}  ·  PUNISHES ${s.punishes}  ·  THROW TECHS ${s.throwTechs}  ·  FEATS ${state.featsUnlocked.length}`, 660, 186);
}
export function drawResult(ctx, state) {
  const buttons = [];
  const winner = state.winner || (state.p1.wins > state.p2.wins ? state.p1 : state.p2);
  ctx.fillStyle = 'rgba(8,6,12,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const grade = gradeFor(state);
  ctx.fillStyle = '#f2c94c';
  ctx.beginPath(); ctx.arc(640, 150, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#241d18';
  ctx.font = `bold 44px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(grade, 640, 152);
  textCentered(ctx, 'GRADE', 640, 208, `bold 12px ${FONT_BODY}`, PALETTE.muted);
  textCentered(ctx, `${winner.def.name} WINS THE MATCH`, 640, 260, `bold 40px ${FONT_DISPLAY}`, '#f3ead2');
  textCentered(ctx, `${state.p1.wins} — ${state.p2.wins}  ·  ${state.arena.name}`, 640, 306, `16px ${FONT_BODY}`, PALETTE.muted);
  // Summary strip.
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(340, 340, 600, 96, 12); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const s = state.stats;
  const cells = [
    [`MAX COMBO`, `${s.maxCombo}-HIT`],
    [`COUNTERS`, `${s.counters || 0}`],
    [`GUARD BREAKS`, `${s.guardBreaks || 0}`],
    [`JUST GUARDS`, `${s.justGuards}`],
    [`PUNISHES`, `${s.punishes}`],
    [`THROW TECHS`, `${s.throwTechs}`],
  ];
  cells.forEach((c, i) => {
    const x = 340 + i * 100;
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `11px ${FONT_BODY}`;
    ctx.textAlign = 'center';
    ctx.fillText(c[0], x + 50, 368);
    ctx.fillStyle = '#f3ead2';
    ctx.font = `bold 22px ${FONT_NUM}`;
    ctx.fillText(c[1], x + 50, 398);
  });
  drawRoadmap(ctx, state, 340, 480, 600);
  // Buttons.
  const labels = state.mode === 'arcade'
    ? [['rematch', 'REMATCH'], ['route-safe', '[Q] SAFE ROUTE'], ['route-risky', '[E] RISKY BOUNTY'], ['title', 'TITLE']]
    : [['rematch', 'REMATCH'], ['change', 'CHANGE FIGHTERS'], ['title', 'TITLE']];
  labels.forEach((l, i) => {
    const x = 340 + i * (600 / labels.length) + 8;
    const w = 600 / labels.length - 16;
    ctx.fillStyle = i === 0 ? '#b3272e' : 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, 540, w, 48, 8); ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    textCentered(ctx, l[1], x + w / 2, 565, `bold 14px ${FONT_BODY}`, '#f3ead2');
    buttons.push({ x, y: 540, w, h: 48, action: l[0] });
  });
  return buttons;
}

// Stage Roadmap S1..S6: the visible ladder of arenas, with the current stage
// lit and cleared stages starred.
export function drawRoadmap(ctx, state, x, y, w) {
  const n = ARENAS.length;
  const step = w / n;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < n; i += 1) {
    const cx = x + step * (i + 0.5);
    const current = i === state.arenaIndex;
    const cleared = (state.progress.stars[`s${i + 1}`] || 0) > 0;
    ctx.fillStyle = current ? '#e8c574' : 'rgba(8,6,12,0.72)';
    ctx.beginPath();
    ctx.arc(cx, y, current ? 15 : 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8c574';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = current ? '#241d18' : '#f3ead2';
    ctx.font = `bold 11px ${FONT_NUM}`;
    ctx.fillText(`S${i + 1}`, cx, y);
    ctx.fillStyle = cleared ? '#f2c94c' : '#9a8f7a';
    ctx.font = `11px ${FONT_BODY}`;
    ctx.fillText(cleared ? '★' : ARENAS[i].name, cx, y + 26);
  }
}

// Match HUD: health bars, Guard-Break gauges, round pips, timer,
// Heat tiers with SUPER READY, names with archetype tags.
import { PALETTE, FONT_DISPLAY, FONT_NUM, FONT_BODY } from '../data/palette.js';
import { heatTier, heatTierName } from '../systems/heat.js';
import { pill } from './pills.js';
const PANEL = 'rgba(8,6,12,0.8)';

function healthBar(ctx, x, y, w, f, flip) {
  const ratio = Math.max(0, f.hp / f.maxHp);
  ctx.fillStyle = PANEL;
  ctx.fillRect(x - 2, y - 2, w + 4, 22);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 2, y - 2, w + 4, 22);
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, '#e64848');
  grad.addColorStop(1, '#f2c94c');
  ctx.fillStyle = grad;
  if (flip) ctx.fillRect(x + w * (1 - ratio), y, w * ratio, 18);
  else ctx.fillRect(x, y, w * ratio, 18);
  // Chip segments: blocked chip damage reads on the bar.
  ctx.fillStyle = 'rgba(8,6,12,0.55)';
  for (let i = 1; i < 8; i++) ctx.fillRect(x + w * i / 8 - 1, y, 2, 18);
}
function guardBar(ctx, x, y, w, f, flip) {
  const ratio = Math.max(0, (f.guardPts ?? 100) / 100);
  ctx.fillStyle = PANEL;
  ctx.fillRect(x - 1, y - 1, w + 2, 9);
  ctx.fillStyle = ratio < 0.3 ? '#e64848' : '#7fe3ff';
  if (flip) ctx.fillRect(x + w * (1 - ratio), y, w * ratio, 7);
  else ctx.fillRect(x, y, w * ratio, 7);
  ctx.strokeStyle = 'rgba(127,227,255,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 1, y - 1, w + 2, 9);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `bold 8px ${FONT_BODY}`;
  ctx.textBaseline = 'middle';
  if (flip) { ctx.textAlign = 'right'; ctx.fillText('GUARD', x - 6, y + 4); }
  else { ctx.textAlign = 'left'; ctx.fillText('GUARD', x + w + 6, y + 4); }
}
function pips(ctx, cx, y, wins, color) {
  for (let i = 0; i < 2; i += 1) {
    ctx.beginPath();
    ctx.arc(cx + (i - 0.5) * 22, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = i < wins ? color : PANEL;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
function heatMeter(ctx, x, y, w, f, flip, frame) {
  const ratio = f.heat / 100;
  ctx.fillStyle = PANEL;
  ctx.fillRect(x, y, w, 10);
  const tier = heatTier(f);
  const color = tier >= 3 ? '#ff6a2c' : tier === 2 ? '#ff8a3c' : tier === 1 ? '#e8a94c' : '#5a5245';
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w * ratio, 10);
  ctx.strokeStyle = 'rgba(232,197,116,.6)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, 10);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 10px ${FONT_BODY}`;
  ctx.textBaseline = 'middle';
  const tierLabel = heatTierName(f);
  const tw = ctx.measureText(tierLabel).width;
  if (flip) { ctx.textAlign = 'right'; ctx.fillText(tierLabel, x - 8, y + 5); }
  else { ctx.textAlign = 'left'; ctx.fillText(tierLabel, x + w + 8, y + 5); }
  if (tier >= 2) {
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(frame * 0.15);
    ctx.fillStyle = '#f2c94c';
    ctx.font = `bold 11px ${FONT_BODY}`;
    ctx.textAlign = flip ? 'right' : 'left';
    ctx.fillText('SUPER READY', flip ? x - 8 - tw - 14 : x + w + 8 + tw + 14, y + 5);
    ctx.globalAlpha = 1;
  }
}
function nameTag(ctx, x, y, f, flip) {
  const label = `P${f.side + 1} · ${f.def.name}`;
  ctx.font = `bold 15px ${FONT_DISPLAY}`;
  ctx.textBaseline = 'middle';
  const lw = ctx.measureText(label).width;
  ctx.fillStyle = f.def.accent;
  ctx.textAlign = flip ? 'right' : 'left';
  ctx.fillText(label, x, y);
  ctx.font = `bold 11px ${FONT_BODY}`;
  ctx.fillStyle = '#f2c94c';
  ctx.textAlign = flip ? 'right' : 'left';
  ctx.fillText(f.def.arch || '', flip ? x - lw - 10 : x + lw + 10, y);
}
export function drawHUD(ctx, state) {
  const { p1, p2 } = state;
  const y = 14;
  nameTag(ctx, 20, y + 8, p1, false);
  nameTag(ctx, 1260, y + 8, p2, true);
  healthBar(ctx, 20, 34, 520, p1, false);
  healthBar(ctx, 740, 34, 520, p2, true);
  guardBar(ctx, 20, 58, 520, p1, false);
  guardBar(ctx, 740, 58, 520, p2, true);
  const secs = Math.max(0, Math.ceil(state.timerFrames / 60));
  ctx.fillStyle = PANEL;
  ctx.beginPath();
  ctx.arc(640, 44, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 26px ${FONT_NUM}`;
  ctx.textAlign = 'center';
  ctx.fillText(secs, 640, 45);
  pips(ctx, 588, 92, p1.wins, '#e8c574');
  pips(ctx, 692, 92, p2.wins, '#e8c574');
  heatMeter(ctx, 20, 72, 220, p1, false, state.frame);
  heatMeter(ctx, 1040, 72, 220, p2, true, state.frame);
  pill(ctx, 20, 88, 190, 22, 'rgba(8,6,12,0.72)', PALETTE.brass, `${state.arena.stage} · ${state.arena.name}`, `12px ${FONT_BODY}`);
  if (state.mode === 'arcade' || state.mode === 'endless') {
    const done = state.goals.filter((g) => g.done).length;
    pill(ctx, 1070, 88, 190, 22, 'rgba(8,6,12,0.72)', PALETTE.brass, `GOALS ${done}/3`, `12px ${FONT_BODY}`);
    pill(ctx, 590, 106, 100, 20, 'rgba(8,6,12,0.6)', null, `SEED #${String(state.seed).slice(-4)}`, `11px ${FONT_NUM}`);
    if (state.route) pill(ctx, 20, 116, 190, 20, 'rgba(8,6,12,0.6)', null, `ROUTE: ${state.route}`, `11px ${FONT_BODY}`);
  }
  if (state.phase === 'intro') {
    ctx.font = `bold 54px ${FONT_DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3ead2';
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(8,6,12,0.85)';
    ctx.strokeText(`ROUND ${state.round}`, 640, 300);
    ctx.fillText(`ROUND ${state.round}`, 640, 300);
    if (state.phaseT > 40) {
      ctx.font = `bold 40px ${FONT_DISPLAY}`;
      ctx.fillStyle = '#f2c94c';
      ctx.strokeText('FIGHT!', 640, 360);
      ctx.fillText('FIGHT!', 640, 360);
    }
  }
  if (state.phase === 'end') {
    ctx.font = `bold 64px ${FONT_DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(8,6,12,0.9)';
    const loser = state.p1.ko ? state.p1 : state.p2.ko ? state.p2 : null;
    const winner = loser ? (loser === state.p1 ? state.p2 : state.p1) : null;
    const label = loser ? `K.O.! ${winner.side === 0 ? 'P1' : 'P2'} WINS · ${state.p1.wins}-${state.p2.wins}` : 'TIME UP!';
    ctx.strokeText(label, 640, 300);
    ctx.fillStyle = '#e64848';
    ctx.fillText(label, 640, 300);
  }
}

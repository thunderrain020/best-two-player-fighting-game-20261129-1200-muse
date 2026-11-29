// Slim 2-row match HUD: health bars (with chip-damage ghost), round pips,
// 99-second timer, 3-tier Heat meters, names, and the GOALS / ROUTE / SEED
// pills tucked at the margins so the fighting lane stays unobstructed.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_NUM, FONT_BODY } from '../data/palette.js';
import { heatTier, heatTierName } from '../systems/heat.js';
import { pill } from './pills.js';

function healthBar(ctx, x, y, w, f, flip) {
  const ratio = Math.max(0, f.hp / f.maxHp);
  ctx.fillStyle = 'rgba(8,6,12,0.8)';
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
  // Ghost of recently lost HP.
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  const ghost = Math.min(w * 0.06, w * (1 - ratio) * 0.25);
  if (flip) ctx.fillRect(x, y, ghost, 18);
  else ctx.fillRect(x + w - ghost, y, ghost, 18);
}
function pips(ctx, cx, y, wins, color) {
  for (let i = 0; i < 2; i += 1) {
    ctx.beginPath();
    ctx.arc(cx + (i - 0.5) * 22, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = i < wins ? color : 'rgba(8,6,12,0.7)';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
function heatMeter(ctx, x, y, w, f, flip) {
  const ratio = f.heat / 100;
  ctx.fillStyle = 'rgba(8,6,12,0.8)';
  ctx.fillRect(x, y, w, 10);
  const tier = heatTier(f);
  const color = tier >= 3 ? '#ff6a2c' : tier === 2 ? '#ff8a3c' : tier === 1 ? '#e8a94c' : '#5a5245';
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w * ratio, 10);
  ctx.strokeStyle = 'rgba(232,197,116,0.6)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, 10);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 10px ${FONT_BODY}`;
  ctx.textBaseline = 'middle';
  if (flip) {
    ctx.textAlign = 'right';
    ctx.fillText(heatTierName(f), x - 8, y + 5);
  } else {
    ctx.textAlign = 'left';
    ctx.fillText(heatTierName(f), x + w + 8, y + 5);
  }
}
export function drawHUD(ctx, state) {
  const { p1, p2 } = state;
  const y = 14;
  // Names.
  ctx.font = `bold 15px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = p1.def.accent;
  ctx.fillText(`P1 · ${p1.def.name}`, 20, y + 8);
  ctx.textAlign = 'right';
  ctx.fillStyle = p2.def.accent;
  ctx.fillText(`${p2.def.name} · P2`, 1260, y + 8);
  // Health bars.
  healthBar(ctx, 20, 34, 520, p1, false);
  healthBar(ctx, 740, 34, 520, p2, true);
  // Timer.
  const secs = Math.max(0, Math.ceil(state.timerFrames / 60));
  ctx.fillStyle = 'rgba(8,6,12,0.8)';
  ctx.beginPath();
  ctx.arc(640, 44, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 26px ${FONT_NUM}`;
  ctx.textAlign = 'center';
  ctx.fillText(String(secs), 640, 45);
  // Round pips: P1 left of the timer, P2 right.
  pips(ctx, 588, 84, p1.wins, '#e8c574');
  pips(ctx, 692, 84, p2.wins, '#e8c574');
  // Heat meters (row 2).
  heatMeter(ctx, 20, 62, 220, p1, false);
  heatMeter(ctx, 1040, 62, 220, p2, true);
  // Stage + goals pills at the margins.
  pill(ctx, 20, 82, 190, 22, 'rgba(8,6,12,0.72)', PALETTE.brass, `${state.arena.stage} · ${state.arena.name}`, `12px ${FONT_BODY}`);
  const done = state.goals.filter((g) => g.done).length;
  pill(ctx, 1070, 82, 190, 22, 'rgba(8,6,12,0.72)', PALETTE.brass, `GOALS ${done}/3`, `12px ${FONT_BODY}`);
  pill(ctx, 590, 100, 100, 20, 'rgba(8,6,12,0.6)', null, `SEED #${String(state.seed).slice(-4)}`, `11px ${FONT_NUM}`);
  if (state.route) pill(ctx, 20, 110, 190, 20, 'rgba(8,6,12,0.6)', null, `ROUTE: ${state.route}`, `11px ${FONT_BODY}`);
  // Round intro / KO banners.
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
    const label = loser ? 'K.O.!' : 'TIME UP!';
    ctx.strokeText(label, 640, 300);
    ctx.fillStyle = '#e64848';
    ctx.fillText(label, 640, 300);
  }
  void FIELD;
}

// Title screen: guild banner, mode buttons, difficulty pills, save slots and
// the Daily Seed badge. Mouse-first; arrow keys + Enter also work.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY, FONT_NUM } from '../data/palette.js';
import { pill, textCentered } from './pills.js';
import { dailySeed } from '../core/storage.js';
export function drawTitle(ctx, state) {
  const buttons = [];
  ctx.fillStyle = 'rgba(8,6,12,0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'ANVIL & SILK', 640, 120, `bold 72px ${FONT_DISPLAY}`, PALETTE.brass);
  textCentered(ctx, '—  L A N T E R N   R I N G  —', 640, 176, `bold 26px ${FONT_DISPLAY}`, '#f3ead2');
  textCentered(ctx, 'Two duelists. One ring. Read your opponent.', 640, 214, `16px ${FONT_BODY}`, PALETTE.muted);
  const modes = [
    { id: 'versus', label: '2P VERSUS', sub: 'Shared keyboard duel' },
    { id: 'arcade', label: '1P ARCADE', sub: '6-stage ladder + bosses' },
    { id: 'endless', label: 'ENDLESS GAUNTLET', sub: 'Waves until you fall' },
    { id: 'training', label: 'TRAINING LAB', sub: 'Hitboxes + frame data' },
  ];
  modes.forEach((m, i) => {
    const x = 290 + i * 180;
    const y = 280;
    const hot = state.titleChoice === i;
    ctx.fillStyle = hot ? '#3a2f1a' : 'rgba(8,6,12,0.72)';
    ctx.beginPath(); ctx.roundRect(x, y, 160, 84, 10); ctx.fill();
    ctx.strokeStyle = hot ? PALETTE.gold : PALETTE.brass;
    ctx.lineWidth = hot ? 3 : 1.5;
    ctx.stroke();
    textCentered(ctx, m.label, x + 80, y + 30, `bold 15px ${FONT_BODY}`, '#f3ead2');
    textCentered(ctx, m.sub, x + 80, y + 58, `11px ${FONT_BODY}`, PALETTE.muted);
    buttons.push({ x, y, w: 160, h: 84, action: `mode:${m.id}` });
  });
  // Difficulty pills.
  textCentered(ctx, 'DIFFICULTY', 640, 410, `bold 13px ${FONT_BODY}`, PALETTE.muted);
  ['calm', 'standard', 'hard'].forEach((d, i) => {
    const x = 490 + i * 100;
    const hot = state.difficulty === d;
    pill(ctx, x, 426, 88, 30, hot ? '#3a2f1a' : 'rgba(8,6,12,0.72)', hot ? PALETTE.gold : PALETTE.brass, d.toUpperCase(), `bold 13px ${FONT_BODY}`, hot ? '#f2c94c' : '#f3ead2');
    buttons.push({ x, y: 426, w: 88, h: 30, action: `diff:${d}` });
  });
  // Save slots.
  textCentered(ctx, 'SAVE SLOTS', 640, 490, `bold 13px ${FONT_BODY}`, PALETTE.muted);
  state.progress.slots.forEach((slot, i) => {
    const x = 440 + i * 140;
    const label = slot ? `SLOT ${i + 1} · ${slot.wins || 0}W · ${slot.difficulty || ''}` : `SLOT ${i + 1} · EMPTY`;
    const hot = state.progress.slot === i;
    pill(ctx, x, 506, 128, 30, hot ? '#3a2f1a' : 'rgba(8,6,12,0.72)', hot ? PALETTE.gold : PALETTE.brass, label, `11px ${FONT_BODY}`, hot ? '#f2c94c' : '#f3ead2');
    buttons.push({ x, y: 506, w: 128, h: 30, action: `slot:${i}` });
  });
  pill(ctx, 540, 560, 200, 26, 'rgba(8,6,12,0.6)', null, `DAILY SEED #${dailySeed()}`, `12px ${FONT_NUM}`);
  textCentered(ctx, 'Click a mode, or use ← → + Enter  ·  [C] Codex  ·  [F] Feats', 640, 620, `13px ${FONT_BODY}`, PALETTE.muted);
  return buttons;
}

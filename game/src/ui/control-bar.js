// One single crisp bottom control bar line. Never more than one line.
import { FIELD } from '../core/config.js';
import { FONT_BODY } from '../data/palette.js';
export function drawControlBar(ctx, state) {
  const y = FIELD.height - 24;
  ctx.fillStyle = 'rgba(8,6,12,0.72)';
  ctx.fillRect(0, y - 14, FIELD.width, 28);
  ctx.fillStyle = '#e8c574';
  ctx.fillRect(0, y - 14, FIELD.width, 2);
  const text = state.mode === 'versus'
    ? 'P1: WASD + F/G/H/T/R  ·  P2: ARROWS + J/K/L/U/O  ·  [ESC] PAUSE  ·  [C] CODEX  ·  [H] HITBOXES'
    : 'P1: WASD + F/G/H/T/R  ·  [ESC] PAUSE  ·  [C] CODEX  ·  [H] HITBOXES';
  ctx.fillStyle = '#f3ead2';
  ctx.font = `13px ${FONT_BODY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, FIELD.width / 2, y + 1);
}

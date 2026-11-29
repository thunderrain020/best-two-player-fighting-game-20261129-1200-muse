// Stage Roadmap S1..S6: the visible ladder of arenas, with the current stage
// lit and cleared stages starred.
import { ARENAS } from '../data/arenas.js';
import { FONT_BODY, FONT_NUM } from '../data/palette.js';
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

// Six-fighter roster for the compact draft shot: six readable cards
// (portrait, name, archetype, signature-move line) across the top, plus
// the six arena chips along the bottom. The old 480x80 strip with r=10
// portraits and 8px names was unreadable, so the game read as 2 fighters.
import { PALETTE, FONT_BODY } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { ARENAS } from '../data/arenas.js';
import { moveFor } from '../data/moves.js';
import { textCentered } from './pills.js';

const SHORT_ARENA = {
  wharf: 'WHARF', kiln: 'KILN', belltower: 'BELLTOWER',
  teacourt: 'TEA-COURT', forge: 'FORGE', jaderoof: 'JADE ROOF',
};

export function drawRosterStrip(ctx, state) {
  // Six cards: x=190..1090, y=100..212, each 150w. The full move line
  // (name + reach + S/A/R + on-block) does not fit one 10px line in
  // 150px for the longest names, so it is two 10px lines: move + reach,
  // then S/A/R + on-block. All four data elements are shown.
  FIGHTERS.forEach((f, i) => {
    const x = 190 + i * 150, y = 100, w = 150, h = 112;
    ctx.fillStyle = 'rgba(8,6,12,0.82)';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = f.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Portrait: cloth disc r=28, skin head, accent bar.
    // (textCentered uses textBaseline 'middle', so these y values are
    // centres: the bottom move line centres at 205, glyphs end ~210,
    // inside the card's bottom edge at 212.)
    const cx = x + 75, cy = 129;
    ctx.fillStyle = f.cloth;
    ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = f.skin;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = f.accent;
    ctx.fillRect(cx - 14, cy + 20, 28, 4);
    textCentered(ctx, f.name.toUpperCase(), cx, 168, `bold 15px ${FONT_BODY}`, '#f3ead2');
    textCentered(ctx, f.arch || '', cx, 181, `11px ${FONT_BODY}`, '#f2c94c');
    const sp1 = moveFor(f.id, 'SP1');
    if (sp1) {
      textCentered(ctx, `${sp1.name} · ${(sp1.reach / 96).toFixed(1)}m`, cx, 194, `10px ${FONT_BODY}`, '#f3ead2');
      textCentered(ctx, `${sp1.startup}/${sp1.active}/${sp1.recovery} · ${-sp1.bstun}`, cx, 205, `10px ${FONT_BODY}`, PALETTE.muted);
    }
  });
  // Six arena chips S1..S6 along the bottom, between the draft cards
  // (end 660) and the control bar (starts 682). The row under the cards
  // would cross the fighters' faces, so the chips live down here.
  ARENAS.forEach((a, i) => {
    const x = 290 + i * 118, y = 662, w = 110, h = 18;
    const hot = state.arena && state.arena.id === a.id;
    ctx.fillStyle = hot ? '#3a2f1a' : 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill();
    ctx.strokeStyle = hot ? PALETTE.gold : a.accent;
    ctx.lineWidth = hot ? 2 : 1.5;
    ctx.stroke();
    textCentered(ctx, `${a.stage} ${SHORT_ARENA[a.id] || a.name.toUpperCase()}`, x + w / 2, y + 10, `bold 11px ${FONT_BODY}`, hot ? '#f2c94c' : '#f3ead2');
  });
}

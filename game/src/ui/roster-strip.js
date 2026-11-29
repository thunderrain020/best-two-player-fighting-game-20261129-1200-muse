// 6-fighter roster strip for the compact draft panel: every fighter as a
// mini silhouette with first name + archetype and a 4-bar HP/SPD/RCH/PWR
// strip, plus a data-driven 1-line mixup/counterplay tip for the current
// match-up (reach in m, on-block frames from the move table). Drawn in the
// top panel of the draft shot, never over the fighters.
import { FIGHTERS } from '../data/fighters.js';
import { moveFor } from '../data/moves.js';
import { PALETTE, FONT_BODY } from '../data/palette.js';
import { textCentered } from './pills.js';

const INK = '#0d0a10';
const M = (px) => `${(px / 96).toFixed(1)}m`;

function miniFighter(ctx, cx, y, d) {
  // Head + headgear hint.
  ctx.fillStyle = d.skin;
  ctx.beginPath(); ctx.arc(cx, y + 6, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  if (d.id === 'taro') {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.moveTo(cx - 11, y + 2); ctx.lineTo(cx + 11, y + 2); ctx.lineTo(cx, y - 8); ctx.closePath(); ctx.fill();
  } else if (d.id === 'sora') {
    ctx.fillStyle = '#7fe3ff'; ctx.fillRect(cx - 4, y + 3, 8, 3);
  } else if (d.id === 'vespera') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(cx - 8, y - 2); ctx.lineTo(cx + 8, y - 2); ctx.lineTo(cx, y - 12); ctx.closePath(); ctx.fill();
  } else if (d.id === 'meiling') {
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(cx + 5, y - 4, 3, 8);
  } else if (d.id === 'bram') {
    ctx.fillStyle = '#c9962e';
    ctx.beginPath(); ctx.moveTo(cx - 9, y - 2); ctx.lineTo(cx - 12, y - 10); ctx.lineTo(cx - 5, y - 4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 9, y - 2); ctx.lineTo(cx + 12, y - 10); ctx.lineTo(cx + 5, y - 4); ctx.closePath(); ctx.fill();
  }
  // Torso: wide for the grappler, flared robe for the alchemist.
  const w = d.id === 'bram' ? 13 : d.id === 'meiling' ? 12 : 9;
  ctx.fillStyle = d.cloth;
  ctx.beginPath(); ctx.moveTo(cx - w, y + 12); ctx.lineTo(cx + w, y + 12);
  ctx.lineTo(cx + w + 3, y + 32); ctx.lineTo(cx - w - 3, y + 32); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = d.accent; ctx.fillRect(cx - w, y + 26, w * 2, 3);
  if (d.id === 'kaelen') {
    ctx.strokeStyle = d.accent; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 8, y + 14);
    ctx.quadraticCurveTo(cx - 18, y + 18, cx - 22, y + 26); ctx.stroke();
  }
}

export function drawRosterStrip(ctx, state) {
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(300, 110, 680, 96, 10); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  textCentered(ctx, 'THE SIX · CHOOSE YOUR MATCH-UP', 640, 124, `bold 11px ${FONT_BODY}`, '#f2c94c');
  FIGHTERS.forEach((d, i) => {
    const cx = 356 + i * 113;
    miniFighter(ctx, cx, 132, d);
    textCentered(ctx, `${d.name.split(' ')[0].toUpperCase()} · ${d.arch}`, cx, 174, `bold 8px ${FONT_BODY}`, '#f3ead2');
    // HP / SPD / RCH / PWR bars, same order as the side match-up panels.
    const vals = [d.stats.hp, d.stats.spd, d.stats.rch, d.stats.pwr];
    vals.forEach((v, k) => {
      const bx = cx - 39 + k * 20;
      ctx.fillStyle = 'rgba(8,6,12,0.8)';
      ctx.fillRect(bx, 180, 18, 5);
      ctx.fillStyle = '#e8c574';
      ctx.fillRect(bx, 180, 18 * (v / 10), 5);
    });
  });
  const p1 = state.p1.def;
  const sp1 = moveFor(p1.id, 'SP1');
  const first = p1.name.split(' ')[0];
  textCentered(ctx, `TIP: Bait ${first}'s ${M(sp1.reach)} ${sp1.name} (${-sp1.bstun}f on block), then dash-throw the high guard`, 640, 200, `12px ${FONT_BODY}`, '#7fe3ff');
}

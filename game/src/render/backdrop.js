// Arena backdrop: sky gradient, a luminous horizon band behind the fighting
// lane (so dark-inked fighters and bright clothes pop), a big soft moon/sun,
// per-arena grounded architecture, and a textured floor with a centre glow.
// The combat band stays clean and desaturated so the fighters read instantly.
import { FIELD } from '../core/config.js';
import { drawArchitecture } from './backdrop-arch.js';
function hangLantern(ctx, x, top, len, color, t, phase) {
  const sway = Math.sin(t * 0.9 + phase) * 4;
  const lx = x + sway;
  const y = top + len;
  ctx.strokeStyle = '#241d18';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(lx, y - 16); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(lx, y, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
}
function hangBanner(ctx, x, top, len, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x - 13, top); ctx.lineTo(x + 13, top);
  ctx.lineTo(x + 13, top + len); ctx.lineTo(x, top + len - 12); ctx.lineTo(x - 13, top + len);
  ctx.closePath(); ctx.fill();
}
function hangChain(ctx, x, top, len) {
  ctx.strokeStyle = '#8a8f9a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + len); ctx.stroke();
  ctx.fillStyle = '#5a6a72';
  ctx.beginPath(); ctx.arc(x, top + len + 6, 8, 0, Math.PI * 2); ctx.fill();
}
function drawOverhead(ctx, arena, t) {
  const id = arena.id;
  const beam = { kiln: '#4a2f22', belltower: '#2a2f3a', teacourt: '#7a5a34', forge: '#241a1a', jaderoof: '#1e3a2e' }[id] || '#2e2118';
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, FIELD.width, 26);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 26, FIELD.width, 3);
  // Second gantry beam across the upper third, with hung lanterns.
  ctx.fillStyle = beam;
  ctx.fillRect(0, 150, FIELD.width, 14);
  hangLantern(ctx, 320, 164, 34, arena.glow, t, 1.3);
  hangLantern(ctx, 640, 164, 34, arena.glow, t, 2.1);
  hangLantern(ctx, 960, 164, 34, arena.glow, t, 0.7);
  if (id === 'wharf') {
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(40, 26, 14, 150);
    ctx.fillRect(1226, 26, 14, 150);
    hangLantern(ctx, 150, 26, 52, '#f2c94c', t, 0.4);
    hangLantern(ctx, 320, 26, 68, '#e64848', t, 1.7);
    hangLantern(ctx, 960, 26, 60, '#e64848', t, 2.6);
    hangLantern(ctx, 1160, 26, 48, '#f2c94c', t, 3.4);
    hangBanner(ctx, 60, 26, 120, '#b3272e');
    hangBanner(ctx, 1220, 26, 120, '#e8a94c');
  } else if (id === 'kiln') {
    ctx.fillStyle = '#3a2115';
    ctx.fillRect(120, 26, 16, 96);
    ctx.fillRect(1144, 26, 16, 96);
    hangChain(ctx, 300, 26, 150);
    hangChain(ctx, 980, 26, 150);
    hangLantern(ctx, 200, 26, 56, '#ff8a3c', t, 1.1);
    hangLantern(ctx, 1080, 26, 56, '#ff8a3c', t, 2.2);
  } else if (id === 'belltower') {
    hangLantern(ctx, 200, 26, 58, '#e8c574', t, 0.8);
    hangLantern(ctx, 1080, 26, 58, '#e8c574', t, 2.9);
    hangBanner(ctx, 110, 26, 110, '#5b2a52');
    hangBanner(ctx, 1170, 26, 110, '#5b2a52');
  } else if (id === 'teacourt') {
    hangLantern(ctx, 180, 26, 54, '#f2c94c', t, 0.2);
    hangLantern(ctx, 1100, 26, 54, '#f2c94c', t, 2.4);
    hangBanner(ctx, 90, 26, 100, '#b3272e');
    hangBanner(ctx, 1190, 26, 100, '#38b28b');
  } else if (id === 'forge') {
    hangChain(ctx, 300, 26, 190);
    hangChain(ctx, 980, 26, 190);
    hangLantern(ctx, 200, 26, 52, '#ff8a3c', t, 1.5);
    hangLantern(ctx, 1080, 26, 52, '#ff8a3c', t, 0.6);
  } else if (id === 'jaderoof') {
    hangLantern(ctx, 200, 26, 56, '#9fd8b8', t, 1.9);
    hangLantern(ctx, 1080, 26, 56, '#9fd8b8', t, 0.3);
    hangBanner(ctx, 90, 26, 108, '#38b28b');
    hangBanner(ctx, 1190, 26, 108, '#38b28b');
  }
}
export function drawBackdrop(ctx, arena, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, arena.sky[0]);
  g.addColorStop(0.55, arena.sky[1]);
  g.addColorStop(0.72, arena.horizon);
  g.addColorStop(1, arena.floor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // Luminous horizon band behind the fighting lane.
  const hb = ctx.createRadialGradient(640, 500, 20, 640, 500, 620);
  hb.addColorStop(0, arena.horizon);
  hb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = hb;
  ctx.fillRect(0, 360, FIELD.width, 260);
  ctx.globalAlpha = 1;
  // Moon / sun glow.
  const mx = 1020, my = 110;
  const glow = ctx.createRadialGradient(mx, my, 8, mx, my, 190);
  glow.addColorStop(0, arena.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = glow;
  ctx.fillRect(mx - 200, my - 200, 400, 400);
  ctx.globalAlpha = 1;
  ctx.fillStyle = arena.glow;
  ctx.beginPath();
  ctx.arc(mx, my, 34, 0, Math.PI * 2);
  ctx.fill();
  // Grounded overhead architecture: a timber/stone beam across the top of
  // every arena, anchored at the screen edges, with lanterns, banners and
  // chains hung from it — the upper third is framed, never empty sky.
  drawOverhead(ctx, arena, t);
  // Grounded per-arena architecture (walls, arches, ships, pillars).
  drawArchitecture(ctx, arena, t);
  // Floor: textured planks / flagstones with a centre radial glow.
  ctx.fillStyle = arena.floor;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.fillStyle = arena.floorLine;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, 4);
  const fg = ctx.createRadialGradient(640, FIELD.groundY + 40, 20, 640, FIELD.groundY + 40, 620);
  fg.addColorStop(0, arena.glow);
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = fg;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.globalAlpha = 1;
  // Floor seams + plank grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 80; x < FIELD.width; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, FIELD.groundY + 6);
    ctx.lineTo(x - 24, FIELD.height);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, FIELD.groundY + 52);
  ctx.lineTo(FIELD.width, FIELD.groundY + 52);
  ctx.stroke();
}

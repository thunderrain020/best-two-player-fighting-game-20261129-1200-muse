// Arena props, two layers: 0 behind, 1 foreground framing.
function sway(t, phase) { return Math.sin(t * 0.9 + phase) * 5; }
function lantern(ctx, p, t, arena) {
  const x = p.x + sway(t, p.phase);
  const y = p.y;
  const s = p.s;
  ctx.strokeStyle = '#241d18'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(p.x, y - 46 * s); ctx.lineTo(x, y - 14 * s); ctx.stroke();
  const g = ctx.createRadialGradient(x, y, 4, x, y, 42 * s);
  g.addColorStop(0, arena.glow); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.35; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 44 * s, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = p.hue % 2 ? '#e64848' : '#f2c94c';
  ctx.beginPath(); ctx.ellipse(x, y, 16 * s, 20 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a3f';
  ctx.fillRect(x - 8 * s, y - 24 * s, 16 * s, 5 * s);
  ctx.fillRect(x - 8 * s, y + 19 * s, 16 * s, 5 * s);
}
function gear(ctx, p, t, arena) {
  const x = p.x, y = p.y, s = p.s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15 + p.phase);
  ctx.fillStyle = '#a8873f';
  for (let i = 0; i < 8; i += 1) { ctx.rotate(Math.PI / 4); ctx.fillRect(-6 * s, -34 * s, 12 * s, 14 * s); }
  ctx.beginPath(); ctx.arc(0, 0, 26 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2a2f3a';
  ctx.beginPath(); ctx.arc(0, 0, 10 * s, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function crate(ctx, p) {
  const x = p.x, y = p.y, s = p.s;
  ctx.fillStyle = '#6b4f33'; ctx.fillRect(x - 26 * s, y - 30 * s, 52 * s, 30 * s);
  ctx.strokeStyle = '#4a3626'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 26 * s, y - 30 * s, 52 * s, 30 * s);
  ctx.beginPath(); ctx.moveTo(x - 26 * s, y - 30 * s); ctx.lineTo(x + 26 * s, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26 * s, y - 30 * s); ctx.lineTo(x - 26 * s, y); ctx.stroke();
}
function banner(ctx, p, t, arena) {
  const x = p.x + sway(t, p.phase) * 0.5, y = p.y, s = p.s;
  ctx.fillStyle = p.hue % 2 ? '#b3272e' : arena.accent;
  ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x + 14 * s, y);
  ctx.lineTo(x + 14 * s, y + 86 * s); ctx.lineTo(x, y + 74 * s); ctx.lineTo(x - 14 * s, y + 86 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f3e2b8';
  ctx.beginPath(); ctx.arc(x, y + 34 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
}
function kiln(ctx, p, arena) {
  const x = p.x, y = p.y, s = p.s;
  ctx.fillStyle = '#5a3a28';
  ctx.beginPath(); ctx.moveTo(x - 44 * s, y); ctx.lineTo(x - 44 * s, y - 70 * s);
  ctx.arc(x, y - 70 * s, 44 * s, Math.PI, 0); ctx.lineTo(x + 44 * s, y); ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(x, y - 20 * s, 4, x, y - 20 * s, 34 * s);
  g.addColorStop(0, '#ff8a3c'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 20 * s, 34 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2a1810';
  ctx.beginPath(); ctx.arc(x, y - 12 * s, 20 * s, Math.PI, 0); ctx.fill();
}
function simple(ctx, p, color, w, h, yOff) {
  ctx.fillStyle = color;
  ctx.fillRect(p.x - (w * p.s) / 2, p.y - h * p.s + (yOff || 0), w * p.s, h * p.s);
}
export function drawProps(ctx, arena, props, t, layer) {
  for (const p of props) {
    if (p.layer !== layer) continue;
    switch (p.kind) {
      case 'lantern': lantern(ctx, p, t, arena); break;
      case 'gear': gear(ctx, p, t, arena); break;
      case 'crate': crate(ctx, p); break;
      case 'banner': banner(ctx, p, t, arena); break;
      case 'kiln': kiln(ctx, p, arena); break;
      case 'barrel': simple(ctx, p, '#7a5a34', 34, 44); break;
      case 'chimney': simple(ctx, p, '#4a2f22', 26, 120, -40); break;
      case 'shelf': simple(ctx, p, '#6b4f33', 90, 8, -50); break;
      case 'pendulum': {
        const px = p.x + Math.sin(t * 0.8 + p.phase) * 26;
        ctx.strokeStyle = '#a8873f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 120 * p.s); ctx.lineTo(px, p.y); ctx.stroke();
        ctx.fillStyle = '#e8c574';
        ctx.beginPath(); ctx.arc(px, p.y, 10 * p.s, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'awning': {
        ctx.fillStyle = '#b3272e';
        ctx.beginPath(); ctx.moveTo(p.x - 60 * p.s, p.y); ctx.lineTo(p.x + 60 * p.s, p.y);
        ctx.lineTo(p.x + 48 * p.s, p.y + 26 * p.s); ctx.lineTo(p.x - 48 * p.s, p.y + 26 * p.s);
        ctx.closePath(); ctx.fill();
        break;
      }
      case 'basin': {
        ctx.fillStyle = '#2c4f6b';
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 52 * p.s, 12 * p.s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e64848';
        ctx.beginPath(); ctx.ellipse(p.x - 12 * p.s, p.y - 2, 7 * p.s, 3 * p.s, 0.4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'table': simple(ctx, p, '#5a3a28', 64, 10, -16); break;
      case 'barge': {
        ctx.fillStyle = 'rgba(10,8,16,0.7)';
        ctx.beginPath(); ctx.moveTo(p.x - 70 * p.s, p.y); ctx.lineTo(p.x + 70 * p.s, p.y);
        ctx.lineTo(p.x + 50 * p.s, p.y + 22 * p.s); ctx.lineTo(p.x - 50 * p.s, p.y + 22 * p.s);
        ctx.closePath(); ctx.fill();
        break;
      }
      case 'rope': {
        ctx.strokeStyle = '#8a6a3f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 60 * p.s);
        ctx.quadraticCurveTo(p.x + sway(t, p.phase), p.y - 20 * p.s, p.x, p.y); ctx.stroke();
        break;
      }
      case 'pagoda': {
        ctx.fillStyle = '#1e3a2e';
        for (let i = 0; i < 3; i += 1) {
          const w = (90 - i * 22) * p.s;
          ctx.beginPath(); ctx.moveTo(p.x - w / 2, p.y - i * 34 * p.s);
          ctx.lineTo(p.x + w / 2, p.y - i * 34 * p.s); ctx.lineTo(p.x, p.y - (i * 34 + 22) * p.s);
          ctx.closePath(); ctx.fill();
        }
        break;
      }
      case 'anvil': {
        ctx.fillStyle = '#3a3f4a';
        ctx.fillRect(p.x - 30 * p.s, p.y - 26 * p.s, 60 * p.s, 12 * p.s);
        ctx.fillRect(p.x - 10 * p.s, p.y - 14 * p.s, 20 * p.s, 14 * p.s);
        break;
      }
      case 'chain': {
        ctx.strokeStyle = '#8a8f9a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 90 * p.s); ctx.lineTo(p.x, p.y); ctx.stroke();
        break;
      }
      default: break;
    }
  }
}

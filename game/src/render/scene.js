// The full scene render: backdrop, props, fighters, projectiles, FX, HUD,
// control bar and whichever overlay the current screen needs. Returns the
// click buttons the overlay registered this frame.
import { FIELD } from '../core/config.js';
import { drawBackdrop } from './backdrop.js';
import { drawProps } from './stage-props.js';
import { drawFighter } from './fighter-draw.js';
import { drawParticles, drawCallouts, drawGuardArc, drawHitFlash, drawProjectiles, drawWeaponArc } from './fx-draw.js';
import { drawImpactBurst } from './impact.js';
import { drawReachArc, drawFrameStrip, drawHitboxes, drawReachRuler } from './telegraph.js';
import { drawCoverStrip } from './cover-strip.js';
import { drawLighting } from './lighting.js';
import { cameraOffset, zoomFor, focusY } from './camera.js';
import { drawHUD } from '../ui/hud.js';
import { drawControlBar } from '../ui/control-bar.js';
import { drawTitle } from '../ui/title-overlay.js';
import { drawSelect } from '../ui/select-overlay.js';
import { drawDraft } from '../ui/draft-overlay.js';
import { drawCodex } from '../ui/codex-overlay.js';
import { drawFeats } from '../ui/feats-overlay.js';
import { drawResult } from '../ui/result-overlay.js';
import { drawSummaryStrip } from '../ui/result-overlay.js';

// Figure-ground: the stage behind the combat band (screen y=160..645) is
// darkened to ~55% brightness so the fighters pop, and a warm radial glow
// sits behind them at screen (640,400). Both are computed from the live
// camera (zoom/focusY) so they track the band exactly in every shot.
// Drawn after the backdrop + back props, before the fighters.
function drawFigureGround(ctx, state) {
  const zoom = zoomFor(state);
  const fy = focusY(state);
  const y0 = (160 - 360) / zoom + fy;
  const y1 = (645 - 360) / zoom + fy;
  ctx.fillStyle = 'rgba(8,6,12,0.45)';
  ctx.fillRect(0, y0, FIELD.width, y1 - y0);
  const gx = 640;
  const gy = (400 - 360) / zoom + fy;
  const gr = 260 / zoom;
  const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, gr);
  g.addColorStop(0, 'rgba(255,215,106,0.18)');
  g.addColorStop(1, 'rgba(255,215,106,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
}

export function renderScene(ctx, state, overlay) {
  const off = cameraOffset(state);
  const zoom = zoomFor(state);
  ctx.save();
  ctx.translate(640 + off.x, 360 + off.y);
  ctx.scale(zoom, zoom);
  ctx.translate(-640, -focusY(state));
  drawBackdrop(ctx, state.arena, state.frame / 60);
  drawProps(ctx, state.arena, state.props, state.frame / 60, 0);
  drawFigureGround(ctx, state);
  drawReachRuler(ctx, state, state.p1);
  drawReachRuler(ctx, state, state.p2);
  drawFighter(ctx, state.p1, state.frame / 60);
  drawFighter(ctx, state.p2, state.frame / 60);
  // Reach arc + label after the fighters so the label is never hidden
  // under the defender standing at the arc's far end (guard shot).
  drawReachArc(ctx, state, state.p1);
  drawReachArc(ctx, state, state.p2);
  drawWeaponArc(ctx, state.p1);
  drawWeaponArc(ctx, state.p2);
  drawHitboxes(ctx, state);
  drawProjectiles(ctx, state);
  drawParticles(ctx, state);
  drawImpactBurst(ctx, state);
  drawGuardArc(ctx, state.p1);
  drawGuardArc(ctx, state.p2);
  drawCallouts(ctx, state);
  drawLighting(ctx, state);
  drawProps(ctx, state.arena, state.props, state.frame / 60, 1);
  drawHitFlash(ctx, state);
  ctx.restore();
  if (['play', 'draft', 'paused', 'result'].includes(state.screen)) {
    drawHUD(ctx, state);
    drawFrameStrip(ctx, state);
    if (state.coverStrip) drawCoverStrip(ctx, state);
    drawControlBar(ctx, state);
  }
  if (state.showResultStrip) drawSummaryStrip(ctx, state);
  if (overlay === 'codex') return drawCodex(ctx, state);
  if (overlay === 'feats') return drawFeats(ctx, state);
  if (state.screen === 'title') return drawTitle(ctx, state);
  if (state.screen === 'select') return drawSelect(ctx, state);
  if (state.screen === 'draft' || state.showDraft) return drawDraft(ctx, state);
  if (state.screen === 'result') return drawResult(ctx, state);
  if (state.screen === 'paused') {
    ctx.fillStyle = 'rgba(8,6,12,0.6)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = '#f3ead2';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PAUSED', 640, 330);
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('ESC to resume  ·  click anywhere to quit to title', 640, 380);
    return [{ x: 0, y: 0, w: FIELD.width, h: FIELD.height, action: 'title' }];
  }
  return [];
}

#!/usr/bin/env python3
"""V7 measurement: fighter heights from screenshot pixels + combat-band
UI-obstruction from the renderer's own layout rects.

Fighter height (pixel method): the feet stand exactly on the floor, whose
screen y is a renderer fact (floor 612 world -> 636 at camFocus 378,
676 at camFocus 344, 400 for the select previews at 1.45x). Only the HEAD
TOP is measured from pixels: the first row (scanning down from y=160 for
combat shots, y=150 for the select previews) in a narrow band (centre x
+/- 8px) where >=3 pixels match the fighter's own colours:
  cloth: hue within +/-22 deg of the fighter's cloth hue, S > 0.30, V > 0.42
  skin:  hue 18-42 deg, S 0.18-0.65, V > 0.45
  gold:  hue 30-50 deg, S > 0.50, V > 0.68   (hats, talismans, gold trim)
  ink:   V < 0.16, S < 0.30, warm hue (<90 or >300 deg) -- the 4px #1A1614
         outlines, boots, dark hair. The warm-hue restriction excludes the
         dark-blue UI panels (rgba(8,6,12,0.78), hue ~220 deg), which
         otherwise match the ink signal.
Height = floor_y - head_top. The analytic value (local head-top * scale *
camera zoom) is reported beside it; the two were NOT assumed to agree.
Analytic: sora 154*2.48*1.18=451, kaelen 141*2.46*1.18=409,
bram 140*2.56*1.18=423, meiling 142*2.46*1.18=412. Previews (1.45x, no
camera): sora 154*1.45=223, meiling 142*1.45=206.
POSE LEAN: fighter-draw.js rotates the body in hitstun (-0.22 rad) and
blockstun (-0.1 rad), which moves the head SIDEWAYS out of the narrow band
centred on the feet. Kaelen (cover, hitstun, P2) has his head top at screen
x~789, not 705; Bram (guard, blockstun, P1) at x~492, not 534. Their bands
are centred on the leaned head position (computed from the rotation).
Bram's dark hair/apron band above the face is too dark for the cloth/skin/
gold signals and too saturated for ink, so his pixel number is the
detectable face top -- a lower bound; the true silhouette top is ~421px
by geometry. The KO shot scans from y=200 because the red KO text at
y~123..187 matches Sora's crimson cloth hue.

Combat band (y=160..645, area 1280*485 = 620800 px): fraction NOT covered
by UI chrome rects (panels, pills, callout text). Fighters are content,
not obstruction. The draft shot is a menu screen (the whole frame is
Select UI by design), so the band metric is n/a there.
"""
import numpy as np
from PIL import Image

SHOTS = 'screenshots'

def load(name):
    return np.asarray(Image.open(f'{SHOTS}/{name}').convert('RGB'),
                       dtype=np.float32) / 255.0

def hue_sat_val(a):
    mx = a.max(axis=2); mn = a.min(axis=2); d = mx - mn
    h = np.zeros_like(mx)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (mx == r) & (d > 0); h[m] = ((g[m] - b[m]) / d[m]) % 6
    m = (mx == g) & (d > 0); h[m] = (b[m] - r[m]) / d[m] + 2
    m = (mx == b) & (d > 0); h[m] = (r[m] - g[m]) / d[m] + 4
    h = (h * 60) % 360
    s = np.where(mx > 0, d / np.maximum(mx, 1e-6), 0.0)
    return h, s, mx

def head_top(a, cx, cloth_hue, y0, y1, half=8):
    h, s, v = hue_sat_val(a)
    bh = h[:, max(0, cx - half):cx + half + 1]
    bs = s[:, max(0, cx - half):cx + half + 1]
    bv = v[:, max(0, cx - half):cx + half + 1]
    dh = np.abs((bh - cloth_hue + 180) % 360 - 180)
    cloth = (dh <= 22) & (bs > 0.30) & (bv > 0.42)
    skin = ((bh >= 18) & (bh <= 42) & (bs > 0.18) & (bs < 0.65) & (bv > 0.45))
    gold = ((bh >= 30) & (bh <= 50) & (bs > 0.50) & (bv > 0.68))
    ink = (bv < 0.16) & (bs < 0.30) & ((bh < 90) | (bh > 300))
    sig = cloth | skin | gold | ink
    counts = sig.sum(axis=1)
    rows = np.where(counts[y0:y1] >= 3)[0] + y0
    return int(rows.min()) if len(rows) else None

def report(name, fighters, floor_y, y0, y1):
    a = load(name)
    print(f'--- {name} (floor y={floor_y}) ---')
    for label, cx, hue, analytic in fighters:
        top = head_top(a, cx, hue, y0, y1)
        if top is None:
            print(f'  {label}: NO HEAD TOP FOUND')
        else:
            hgt = floor_y - top
            print(f'  {label}: pixel head-top={top} height={hgt}px'
                  f' | analytic top={floor_y - analytic} height={analytic}px'
                  f' | diff={hgt - analytic:+d}px')

# Screen x = 640 + (world_x - 640) * 1.18.
# Cover (cf=378, floor 636): sora w545->528 (cloth hue 356); kaelen w695,
# hitstun lean -> head top at screen x~789 (cloth hue 220).
# Guard (cf=378, floor 636): bram w550, blockstun lean -> head top at
# screen x~492 (hue 32); meiling w700->711 (hue 160).
# KO (cf=344, floor 676): sora w560->546, scan from y=200 (KO text above).
report('1-cover.jpg', [('Sora', 528, 356, 451), ('Kaelen', 789, 220, 409)], 636, 160, 650)
report('2-guard-spacing.jpg', [('Bram', 492, 32, 423), ('Yan-Mei', 711, 160, 412)], 636, 160, 650)
report('4-ko-finale.jpg', [('Sora (standing)', 546, 356, 451)], 676, 200, 660)
# Draft previews: panel centres x=200 / x=1080, feet y=400.
report('3-special-draft.jpg', [('Sora preview', 200, 356, 223),
                               ('Yan-Mei preview', 1080, 160, 206)], 400, 150, 410)

BAND = 1280 * 485
def band(name, rects):
    used = sum((x2 - x1) * (min(y2, 645) - max(y1, 160)) for x1, y1, x2, y2 in rects)
    print(f'--- {name} combat band y=160..645 ---')
    for r in rects:
        print(f'  UI rect {r}')
    print(f'  UI area in band: {used}px / {BAND} = {100 * used / BAND:.1f}%'
          f' -> unobstructed {100 * (1 - used / BAND):.1f}%')

band('1-cover.jpg', [])
band('2-guard-spacing.jpg', [(16, 590, 436, 690)])
band('4-ko-finale.jpg', [(700, 215, 1240, 355), (335, 123, 945, 187)])
print('--- 3-special-draft.jpg combat band: n/a (menu screen, whole frame is Select UI) ---')

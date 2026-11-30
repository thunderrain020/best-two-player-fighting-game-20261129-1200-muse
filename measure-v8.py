#!/usr/bin/env python3
"""V8 measurement: fighter heights from screenshot pixels + combat-band
UI-obstruction from the renderer's own layout rects. Adapted from V7's
measure-v7.py (same hue/sat/val head-top method), updated for V8 staging:
floor 645 (focusY 370.5, was 636), KO floor 676 (camFocus 344), new
fighter x positions, new UI rects.

Fighter height (pixel method): the feet stand exactly on the floor, whose
screen y is a renderer fact (floor 612 world -> 645 at focusY 370.5,
676 at camFocus 344). Only the HEAD TOP is measured from pixels: the first
row (scanning down from y=160 for combat shots, y=200 for the KO shot
because the red KO text at y~123..187 matches Sora's crimson cloth hue)
in a narrow band (centre x +/- 8px) where >=3 pixels match the fighter's
own colours:
  cloth: hue within +/-22 deg of the fighter's cloth hue, S > 0.30, V > 0.42
  skin:  hue 18-42 deg, S 0.18-0.65, V > 0.45
  gold:  hue 30-50 deg, S > 0.50, V > 0.68   (hats, talismans, gold trim)
  ink:   V < 0.16, S < 0.30, warm hue (<90 or >300 deg) -- the 6px #0d0a10
         outlines, boots, dark hair. The warm-hue restriction excludes the
         dark-blue UI panels (rgba(8,6,12,0.78), hue ~220 deg).
Height = floor_y - head_top. The analytic value (local head-top * scale *
camera zoom) is reported beside it; the two were NOT assumed to agree.
Analytic: sora 154*2.48*1.18=451, kaelen 141*2.46*1.18=409,
bram 144*2.56*1.18=435 (hair top; headband alone is 140 -> 423),
meiling 142*2.46*1.18=412, vespera 152*2.5*1.18=448, taro 148*2.46*1.18=430.
POSE LEAN: fighter-draw.js rotates the body in hitstun (-0.22 rad) and
blockstun (-0.1 rad), which moves the head SIDEWAYS out of the narrow band
centred on the feet. Kaelen (cover, hitstun, P2) has his head top at screen
x~802, not 730; Bram (guard, P1) may be in blockstun, so his band is
widened to centre 490 +/- 25px. Bram's dark hair/apron band above the face
is too dark for the cloth/skin/gold signals and too saturated for ink, so
his pixel number is the detectable face top -- a lower bound; the true
silhouette top is ~435px by geometry. In the draft shot Vespera's horn
tips (y~197..212) sit behind the roster cards (y=100..212), so her pixel
number is the visible head top below the cards -- a lower bound; the true
top is 448px by geometry.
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
    for label, cx, hue, analytic, half, fy0 in fighters:
        top = head_top(a, cx, hue, fy0 if fy0 is not None else y0, y1, half)
        if top is None:
            print(f'  {label}: NO HEAD TOP FOUND')
        else:
            hgt = floor_y - top
            print(f'  {label}: pixel head-top={top} height={hgt}px'
                  f' | analytic top={floor_y - analytic} height={analytic}px'
                  f' | diff={hgt - analytic:+d}px')

# Screen x = 640 + (world_x - 640) * 1.18.
# Cover (floor 645): sora w520->498, head cx 510 (cloth hue 356);
# kaelen w720, hitstun lean -> head top at screen x~802 (cloth hue 220).
# Guard (floor 645): bram w520, blockstun lean puts the detectable face
# top at screen x~444 (hue 32), band 444 +/- 8; meiling w700->711,
# head cx 723 (hue 160).
# Draft (floor 645): scan from y=213 (below the roster cards, which end
# at 212 and throw skin-matching false positives above that line).
# vespera w500->475, head cx 484 (cloth hue 311); taro w760->782,
# head cx 793 (hue 5).
# KO (floor 676): sora w520->498, head cx 510, scan from y=200.
report('1-cover.jpg', [('Sora', 510, 356, 451, 8, None), ('Kaelen', 802, 220, 409, 8, None)], 645, 160, 650)
report('2-guard-spacing.jpg', [('Bram', 444, 32, 435, 8, None), ('Yan-Mei', 723, 160, 412, 8, None)], 645, 160, 650)
report('3-special-draft.jpg', [('Vespera', 484, 311, 448, 8, 213), ('Taro', 793, 5, 430, 8, 213)], 645, 160, 650)
report('4-ko-finale.jpg', [('Sora (standing)', 510, 356, 451, 8, None)], 676, 200, 660)

BAND = 1280 * 485
def band(name, rects):
    used = sum((x2 - x1) * (min(y2, 645) - max(y1, 160)) for x1, y1, x2, y2 in rects
               if min(y2, 645) > max(y1, 160))
    print(f'--- {name} combat band y=160..645 ---')
    for r in rects:
        print(f'  UI rect {r}')
    print(f'  UI area in band: {used}px / {BAND} = {100 * used / BAND:.1f}%'
          f' -> unobstructed {100 * (1 - used / BAND):.1f}%')

# Cover: combo readout at the left edge (20,190,230,210). Callout and pill
# sit above/below the band. Guard: frame rail + REACH label.
# KO: ledger panel + KO text (clipped to the band).
band('1-cover.jpg', [(20, 190, 230, 210)])
band('2-guard-spacing.jpg', [(1010, 536, 1264, 636), (553, 397, 631, 411)])
band('4-ko-finale.jpg', [(660, 215, 1264, 355), (335, 123, 945, 187)])
print('--- 3-special-draft.jpg combat band: n/a (menu screen, whole frame is Select UI) ---')

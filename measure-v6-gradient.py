#!/usr/bin/env python3
"""Measure V6 fighter heights by horizontal-gradient silhouette detection.

The ink outline's absolute colour varies per shot (haze/glow overlays
lighten it), so instead we detect the fighter's silhouette edges: for each
row, the max horizontal colour gradient inside a +/-70px band around the
fighter's screen-centre x. Rows through the fighter always contain the
body's left/right outline edges; rows above the head / below the feet hold
only smooth backdrop. Top = first row of the longest run of strong-gradient
rows (gaps <=4 allowed for flat interior rows), bottom = last row of it.
Scan y is capped per shot so bottom UI (cover strip, relic cards, control
bar) and the KO ledger cannot extend the measurement.
"""
import sys
from PIL import Image

SHOTS = {
    'tmp-cover.jpg': {
        'fighters': [('Sora', 528), ('Kaelen', 705)],
        'yrange': (160, 650),
    },
    'tmp-guard.jpg': {
        'fighters': [('Bram', 534), ('Yan-Mei', 711)],
        'yrange': (160, 690),
    },
    'tmp-draft.jpg': {
        'fighters': [('Vespera', 546), ('Taro', 734)],
        'yrange': (160, 604),
    },
    'tmp-ko.jpg': {
        'fighters': [('Sora', 546), ('Kaelen-lying', 820)],
        'yrange': (220, 680),
    },
}
W, H = 1280, 720
GRAD = 35   # strong-edge threshold (max channel delta between neighbours)
GAP = 4     # max interior gap rows allowed inside one run

def row_grads(img, cx, y0, y1):
    px = img.load()
    out = []
    for y in range(y0, y1 + 1):
        best = 0
        for x in range(cx - 70, cx + 70):
            r1, g1, b1 = px[x, y]
            r2, g2, b2 = px[x + 1, y]
            d = max(abs(r1 - r2), abs(g1 - g2), abs(b1 - b2))
            if d > best:
                best = d
        out.append(best)
    return out

def longest_run(grads, y0):
    # rows with grad > GRAD, merged across gaps <= GAP
    strong = [i for i, g in enumerate(grads) if g > GRAD]
    if not strong:
        return None
    runs = []
    start = prev = strong[0]
    for i in strong[1:]:
        if i - prev <= GAP + 1:
            prev = i
        else:
            runs.append((start, prev))
            start = prev = i
    runs.append((start, prev))
    s, e = max(runs, key=lambda r: r[1] - r[0])
    return y0 + s, y0 + e

def main():
    base = sys.argv[1] if len(sys.argv) > 1 else '.'
    allok = True
    for name, spec in SHOTS.items():
        img = Image.open(f'{base}/{name}').convert('RGB')
        assert img.size == (W, H), f'{name} is {img.size}'
        y0, y1 = spec['yrange']
        print(f'== {name} ==')
        for fname, cx in spec['fighters']:
            grads = row_grads(img, cx, y0, y1)
            m = longest_run(grads, y0)
            if m is None:
                print(f'  {fname}: NO EDGES FOUND')
                allok = False
                continue
            top, bot = m
            h = bot - top + 1
            flag = 'PASS' if h >= 396 else 'FAIL'
            if 'lying' not in fname and h < 396:
                allok = False
            # context: gradient values at the boundary rows
            print(f'  {fname}: top={top} bot={bot} height={h}px ({h/720*100:.1f}%) [{flag}] '
                  f'grad@top={grads[top-y0]} grad@top-1={grads[top-y0-1] if top>y0 else "-"} '
                  f'grad@bot={grads[bot-y0]} grad@bot+1={grads[bot-y0+1] if bot<y1 else "-"}')
    print('ALL HEIGHT GATES PASS' if allok else 'HEIGHT GATE FAILURE — see above')

if __name__ == '__main__':
    main()

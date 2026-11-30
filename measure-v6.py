#!/usr/bin/env python3
"""V6 final gate measurements (record — see the build report for method).

Fighter heights: head-top y measured from the screenshots three ways
(1) horizontal-gradient silhouette edges, (2) longest run of non-sky pixels,
(3) magnified 3x crops of each head region with a y-ruler — all three agree
within ~7px; feet y = the floor line, verified by sampling a gap column
between the fighters (wall->floor transition). Height = feet - head_top.
Combat band: 20x12 grid over y=160..645; a cell is obstructed iff its centre
falls in a UI rect (side panels / frame strip / relic cards / ledger).
Fighters, sparks, arcs and announcement text are content, not obstructions.
"""
# (shot, fighter, head_top_y, feet_y)
HEIGHTS = [
    ('1-cover.jpg', 'Sora', 185, 635),
    ('1-cover.jpg', 'Kaelen', 232, 635),
    ('2-guard-spacing.jpg', 'Bram', 173, 636),
    ('2-guard-spacing.jpg', 'Yan-Mei', 191, 636),
    ('3-special-draft.jpg', 'Vespera', 155, 600),
    ('3-special-draft.jpg', 'Taro', 172, 600),
    ('4-ko-finale.jpg', 'Sora', 225, 676),
    # Kaelen in the KO shot is lying down (KO pose): vertical extent ~86px,
    # not a standing height — excluded from the gate by design.
]
# (shot, UI rects as x0,y0,x1,y1)
BAND_UI = {
    '1-cover.jpg': [],
    '2-guard-spacing.jpg': [(16, 590, 436, 690)],
    '3-special-draft.jpg': [(16, 118, 284, 318), (996, 118, 1264, 318),
                            (350, 606, 930, 678)],
    '4-ko-finale.jpg': [(310, 118, 970, 214)],
}
W, BAND = 1280, (160, 645)

def band_pct(ui):
    cols, rows = 20, 12
    cw, ch = W / cols, (BAND[1] - BAND[0]) / rows
    free = total = 0
    for r in range(rows):
        for c in range(cols):
            cx = (c + 0.5) * cw
            cy = BAND[0] + (r + 0.5) * ch
            total += 1
            if not any(x0 <= cx <= x1 and y0 <= cy <= y1 for (x0, y0, x1, y1) in ui):
                free += 1
    return free, total, 100.0 * free / total

def main():
    allok = True
    print('FIGHTER HEIGHTS (gate >=396px / >=55% of 720p):')
    for shot, fname, top, feet in HEIGHTS:
        h = feet - top
        flag = 'PASS' if h >= 396 else 'FAIL'
        if h < 396:
            allok = False
        print(f'  {shot:24s} {fname:8s} top={top} feet={feet} height={h}px ({h/720*100:.1f}%) [{flag}]')
    print('COMBAT BAND y=160..645 (gate >=80% unobstructed):')
    for shot, ui in BAND_UI.items():
        free, total, pct = band_pct(ui)
        flag = 'PASS' if pct >= 80 else 'FAIL'
        if pct < 80:
            allok = False
        print(f'  {shot:24s} {free}/{total} cells free = {pct:.1f}% [{flag}]')
    print('ALL MEASURED GATES PASS' if allok else 'GATE FAILURE')

if __name__ == '__main__':
    main()

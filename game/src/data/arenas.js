// 6 distinct arenas with a visible Stage Roadmap (S1..S6). The combat band
// (mid-ground floor and sky behind the fighters) stays clean and rim-lit so
// silhouettes read at 1280x720 and at 300 px thumbnail scale.
// horizon: the luminous mid-ground band behind the fighting lane — bright
// enough that dark-inked fighters and bright clothes pop immediately.
// props: small grounded set-dressing only; the big architecture (kiln wall,
// belltower window and gears, forge trough, pagoda eaves, tea veranda) is
// drawn per arena in render/backdrop-arch.js so nothing floats in mid-air.
export const ARENAS = [
  {
    id: 'wharf', name: 'Lantern Wharf', stage: 'S1',
    sky: ['#232c52', '#2e4a63'], floor: '#4a3626', floorLine: '#6b4f33',
    glow: '#ffb85c', accent: '#e8a94c', horizon: '#244058', drift: 'embers',
    props: ['lantern', 'barge', 'crate', 'rope', 'banner'],
    desc: 'Indigo harbor night, timber pier gantry with hung lanterns and guild banners, moored barge silhouettes.',
  },
  {
    id: 'kiln', name: 'Porcelain Kiln', stage: 'S2',
    sky: ['#4a241c', '#8a4526'], floor: '#5a3a28', floorLine: '#7d5238',
    glow: '#ff7a3c', accent: '#e64848', horizon: '#d86a2e', drift: 'ash',
    props: ['shelf', 'crate', 'chimney', 'lantern'],
    desc: 'Terracotta brick arches, glowing kiln furnace mouth, brick ceiling rafters, drifting ash.',
  },
  {
    id: 'belltower', name: 'Clockwork Belltower', stage: 'S3',
    sky: ['#2a3048', '#55648f'], floor: '#3a3f4a', floorLine: '#5a6274',
    glow: '#e8c574', accent: '#c9a227', horizon: '#8a94b8', drift: 'gears',
    props: ['banner', 'crate', 'lantern'],
    desc: 'Brass escapement gears, pendulum shadow, moonlit stone parapet, giant gears framing the upper corners.',
  },
  {
    id: 'teacourt', name: 'Saffron Tea-Court', stage: 'S4',
    sky: ['#f2c94c', '#e08a3c'], floor: '#8a6a3f', floorLine: '#a8873f',
    glow: '#ffe9a8', accent: '#38b28b', horizon: '#ffd76a', drift: 'petals',
    props: ['basin', 'table', 'lantern', 'banner'],
    desc: 'Warm sunlit courtyard, silk awnings, koi basin, blossom petals.',
  },
  {
    id: 'forge', name: 'Basalt Forge', stage: 'S5',
    sky: ['#2e1e1c', '#5e3226'], floor: '#33302e', floorLine: '#57504a',
    glow: '#ff8a3c', accent: '#ff6a2c', horizon: '#e05e1e', drift: 'sparks',
    props: ['anvil', 'barrel', 'lantern'],
    desc: 'Molten anvil trough, rising sparks, hammered iron chains anchored to overhead forge rafters.',
  },
  {
    id: 'jaderoof', name: 'Imperial Jade Roof', stage: 'S6',
    sky: ['#33446b', '#6b5a8f'], floor: '#2e4a3a', floorLine: '#4a6a52',
    glow: '#9fd8b8', accent: '#38b28b', horizon: '#7fb8a0', drift: 'petals',
    props: ['pagoda', 'banner', 'lantern', 'rope', 'table'],
    desc: 'High pagodas, storm clouds, wind-whipped guild banners, grand finale.',
  },
];
export const ARENA_BY_ID = Object.fromEntries(ARENAS.map((a) => [a.id, a]));
export function arenaAt(i) {
  return ARENAS[((i % ARENAS.length) + ARENAS.length) % ARENAS.length];
}

// 6 distinct arenas with a visible Stage Roadmap (S1..S6). The combat band
// (mid-ground floor and sky behind the fighters) stays clean and rim-lit so
// silhouettes read at 1280x720 and at 300 px thumbnail scale.
export const ARENAS = [
  {
    id: 'wharf', name: 'Lantern Wharf', stage: 'S1',
    sky: ['#1b2340', '#3a2f5a'], floor: '#4a3626', floorLine: '#6b4f33',
    glow: '#ffb85c', accent: '#e8a94c', drift: 'embers',
    props: ['lantern', 'barge', 'crate', 'rope', 'banner'],
    desc: 'Indigo harbor night, swaying pier lanterns, moored barge silhouettes.',
  },
  {
    id: 'kiln', name: 'Porcelain Kiln', stage: 'S2',
    sky: ['#3a1f1a', '#6b3220'], floor: '#5a3a28', floorLine: '#7d5238',
    glow: '#ff7a3c', accent: '#e64848', drift: 'ash',
    props: ['kiln', 'shelf', 'crate', 'chimney', 'lantern'],
    desc: 'Terracotta brick arches, glowing kiln furnace mouth, drifting ash.',
  },
  {
    id: 'belltower', name: 'Clockwork Belltower', stage: 'S3',
    sky: ['#20263a', '#3d4a6b'], floor: '#3a3f4a', floorLine: '#5a6274',
    glow: '#e8c574', accent: '#c9a227', drift: 'gears',
    props: ['gear', 'pendulum', 'banner', 'crate', 'lantern'],
    desc: 'Brass escapement gears, pendulum shadow, moonlit stone parapet.',
  },
  {
    id: 'teacourt', name: 'Saffron Tea-Court', stage: 'S4',
    sky: ['#f2c94c', '#e08a3c'], floor: '#8a6a3f', floorLine: '#a8873f',
    glow: '#ffe9a8', accent: '#38b28b', drift: 'petals',
    props: ['awning', 'basin', 'table', 'lantern', 'banner'],
    desc: 'Warm sunlit courtyard, silk awnings, koi basin, blossom petals.',
  },
  {
    id: 'forge', name: 'Basalt Forge', stage: 'S5',
    sky: ['#241a1a', '#4a2620'], floor: '#33302e', floorLine: '#57504a',
    glow: '#ff8a3c', accent: '#ff6a2c', drift: 'sparks',
    props: ['anvil', 'chain', 'kiln', 'barrel', 'lantern'],
    desc: 'Molten anvil trough, rising sparks, hammered iron chains.',
  },
  {
    id: 'jaderoof', name: 'Imperial Jade Roof', stage: 'S6',
    sky: ['#2a3a5a', '#5a4a7a'], floor: '#2e4a3a', floorLine: '#4a6a52',
    glow: '#9fd8b8', accent: '#38b28b', drift: 'petals',
    props: ['pagoda', 'banner', 'lantern', 'rope', 'table'],
    desc: 'High pagodas, storm clouds, wind-whipped guild banners, grand finale.',
  },
];
export const ARENA_BY_ID = Object.fromEntries(ARENAS.map((a) => [a.id, a]));
export function arenaAt(i) {
  return ARENAS[((i % ARENAS.length) + ARENAS.length) % ARENAS.length];
}

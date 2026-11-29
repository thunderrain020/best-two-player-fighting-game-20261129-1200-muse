# Anvil & Silk: Lantern Ring

An original 2D local two-player fighting game for make.fun's
`best-two-player-fighting-game-20261129-1200` bounty. Two artisan-guild
duelists clash on a shared stage in best-of-3 rounds with a 99-second clock,
a 3-tier Heat meter, readable frame data and a roguelite Relic Draft.

## Play

- **2P Versus (core):** P1 `WASD` + `F` light / `G` heavy / `H` special /
  `T` guard-throw / `R` dash-heat. P2 `Arrows` + `J` / `K` / `L` / `U` / `O`.
  Mouse works on every menu, select screen and draft.
- **1P Arcade:** 6-stage ladder with 3 boss events, route forks
  (`[Q]` safe / `[E]` risky), and a Pick-1-of-3 Relic Draft between bouts.
- **Endless Gauntlet, Training Lab** (hitboxes + frame-data strip),
  **Daily Seed**, 3 save slots, 18 feats, 3 difficulty tiers.

## Roster & stages

6 original fighters — Sora Vance, Kaelen Oakhart, Bram Thorne, Mei-Ling
Zhou, Vespera Ash, Taro Flint — across 6 arenas: Lantern Wharf, Porcelain
Kiln, Clockwork Belltower, Saffron Tea-Court, Basalt Forge, Imperial Jade
Roof. 20 moves with distinct reach and recovery, 18 relics in 3 named sets
(Ironwright Guild, Silkwind Footwork, Emberheart Fury) with live set
bonuses, and a 6-frame input buffer so inputs come out when you mean them.

## Run it

Serve `game/` with any static server (`node serve.ts`, then open
http://localhost:8080). No build step, no network requests, all art and
sound are procedural and original. `?shot=cover|guard|draft|ko&seed=N`
stages a deterministic screenshot scene.

## Structure

`game/src/` is 54 small ESM modules, each under 6,144 B and named for its
one job: `core/` (loop, state, input, audio), `data/` (fighters, moves,
arenas, relics, sets, feats, bosses), `entities/` (fighter, hitbox,
projectile, particle, callout), `systems/` (physics, combat, guard, heat,
AI, draft, goals, progression, shots), `render/` (backdrop, props,
fighters, weapons, FX, lighting, scene) and `ui/` (HUD, overlays).

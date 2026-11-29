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

6 original fighters — Sora Vance, Kaelen Oakhart, Bram Thorne, Yan-Mei
Shen, Vespera Ash, Taro Flint — across 6 arenas: Lantern Wharf, Porcelain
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

## What's new in V4

- **Clean live combat:** mid-fight frame-data/telemetry banners, move-reach
  strings and tip boxes are gone from live play. Only one small
  edge-anchored popup reads at a time (`COUNTER! +180`,
  `JUST GUARD! +4f` at the upper HUD edge) — the depth evidence moved to
  Training Lab, the Codex and the post-match ledger.
- **Six distinct silhouettes:** electric-teal Kaelen, 1.4x-shoulder Bram in
  burnt orange and brass with a horned pauldron, emerald/ivory Yan-Mei Shen
  with topknot hairpin and twin floating censers, violet/silver Vespera
  with veiled hood and split cloak, crimson/amber Taro under a wide bamboo
  hat — all 210–240px, 3px ink outlines, bright rim light, 110px+ spacing
  in staged shots, luminous mid-ground lanes behind the fighters.
- **Reach in meters:** the floor ruler, reach arcs, frame strip, draft
  move lists and Codex all read reach in meters (1 m = 96 px) — Vespera's
  `Long Bell Thrust` is 2.4m, the guard-shot ruler reads 1.8m.
- **Visible 6-fighter roster:** the draft scene now shows all six fighters
  as a portrait strip (silhouette + archetype + HP/SPD/RCH/PWR bars) with
  a data-driven mixup tip, beside the per-fighter match-up panels and the
  Pick-1-of-3 relic draft.
- **Lab-only HITSTOP badge:** the `HITSTOP 13f` badge and the full Read
  Caller / frame-meter telemetry now live in Training Lab only.

## What's new in V3

- **Bigger sculpted fighters:** 210–240px tall (scale 1.40–1.56), broad
  sculpted chest volumes with shoulder pads, thicker limbs, distinct boots,
  bold 3px ink outlines and rim light — no more stick figures. Fighters
  never overlap into one silhouette (95px minimum spacing in staged shots).
- **Grounded overhead framing:** every arena now fills its upper third with
  a timber/stone beam and hung lanterns, banners and chains anchored to it
  (pier gantry, kiln rafters, belltower beams, forge chains) — no vast empty
  sky, and each of the 4 screenshot arenas has its own palette and silhouette.
- **Massive contact feedback:** white-hot 80–110px star-core impact burst
  with gold/crimson spikes and shockwave ring at the exact contact point,
  `HITSTOP 13f` badge, `COUNTER! +180` with `CAUGHT IN STARTUP · +20% DMG`,
  hexagonal `GUARD BLOCKED` shield flash and `BLOCK: HIGH/LOW` stance tags.
- **Frame Meter & Read Caller:** Training Lab shows a segmented frame meter
  (green Startup / red Active / blue Recovery), the floor reach ruler in px,
  `TRAINING DUMMY: GUARD HIGH`, hitbox (red) / hurtbox (green) / pushbox
  (blue), and `WHIFF PUNISHED · 3f INTO 8f RECOVERY` read-caller telemetry.
- **Match-up sheets & ledger:** the draft scene shows per-fighter archetype
  and HP/SPD/RCH/PWR stats, move lists with reach and S/A/R/on-block, a
  232px reach diagram and a 1-line matchup tip beside bold relic cards; the
  KO finale shows `K.O.! P1 WINS · 2-1` and the full Post-Match Combat Ledger
  (DMG · max combo · counters · guard breaks · just guards · punishes ·
  throw techs · feats). Health bars are chip-segmented.
- **Yan-Mei Shen:** the Porcelain Alchemist's name is fully original, with
  no overlap with any commercial game. Sora's heavy is
  `Wrench Cleave · 1.2m`; Vespera's signature is `Long Bell Thrust · 2.4m`.

## What's new in V2

- **Articulated fighters:** two-segment legs with joints and boots,
  distinct torsos and costumes, headgear per fighter (welder hat, hood,
  headband, talisman, horned cowl, bamboo hat), 2.5px ink outlines and rim
  light — no more stick figures. KO bodies sprawl with dropped hats and
  weapons. Fighters are taller (scale 1.22–1.38, ~175–210px).
- **Grounded stages:** per-arena architecture (ships and pier pilings,
  kiln wall and furnace glow, belltower gears and pendulum, tea-court
  veranda, forge molten trough, pagoda eaves), luminous horizon bands,
  brighter skies, every prop on the floor — nothing floats.
- **Guard-Break gauge:** blocking chips a 100pt guard gauge under each HP
  bar; at 0 the guard breaks (45f hitstun, `GUARD BREAK!`). Guard
  regenerates +0.4/frame out of blockstun.
- **Frame data, visible:** Training Lab shows hurtboxes (green), pushbox
  (blue), attack box (red), a dashed reach arc with a `REACH Npx` label on
  the floor, and a frame strip (startup / active / recovery / on block /
  on hit / pushback / reach) — toggle with `[H]`.
- **Counter-hit system:** `COUNTER! +180`, `THROW!`, `CROSS-UP!`,
  `PUNISH!`, `JUST GUARD! +4f` and combo callouts now read
  `5-HIT! · 184 DMG`; total damage and max combo land on the results
  strip (`S MAX COMBO 9 · PUNISH 3 · JUST GUARD 4 · 1,000 DMG · FEATS 1`).
- **Per-fighter stats:** archetype (Brawler / Rushdown / Grappler /
  Alchemist / Zoner / Trickster) plus HP / SPD / RCH / PWR bars on the HUD
  and in the compact draft match-up panels.
- **SUPER READY** pulses beside the Heat tier name when Heat hits the top
  tier; hit-stop sparks are white-hot cores with motion-smear weapon arcs.

`game/src/` is 60 small ESM modules, each under 6,144 B and named for its
one job: `core/` (loop, state, input, audio), `data/` (fighters, moves,
arenas, relics, sets, feats, bosses), `entities/` (fighter, hitbox,
projectile, particle, callout), `systems/` (physics, combat, guard, heat,
AI, draft, goals, progression, shots), `render/` (backdrop, architecture,
props, fighters, headgear, KO bodies, weapons, FX, telegraphs, lighting,
scene) and `ui/` (HUD, overlays).

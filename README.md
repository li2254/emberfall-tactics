# Emberfall Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/li2254/emberfall-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/li2254/emberfall-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

Built for [make.fun](https://make.fun).

Four heroes hold a river ford at dusk against the Ashen Company.
Open `game/index.html` in a desktop browser to play — one static file,
fully offline, no network requests, no external assets. Keyboard + mouse.

## How to play

- Click a hero, then a glowing tile to move (the amber line previews the
  path). Then click a highlighted target to strike or mend, or press
  **Wait**. You can **Undo** a move before acting; right-click also undoes.
- **Bram** the knight fights adjacent and soaks hits. **Wren** the archer
  shoots at range 2–3. **Ilya** the mage splashes ember damage onto
  enemies beside her target. **Sera** the cleric heals at range 1–2.
- Defenders counterattack if you end in their range — the forecast bubble
  and side panel show damage, crit chance, splash and counter before you
  commit.
- Terrain matters: forest and the Ember Fort give cover (the fort also
  heals), hills extend bow/spell range, the river is impassable except
  at the fort bridge.
- Win by routing all five Ashen — or by holding the Ember Fort through
  two enemy phases. Lose if all heroes fall, or the Ashen hold the fort.
- Keys: arrows + Enter to order by keyboard, Space = Wait, E = End Turn,
  Esc = undo/deselect, R = restart, M = mute. Sound is synthesized with
  WebAudio; all art is drawn in code on Canvas.

## Design notes

- Every decision is readable before it is made: movement range, path,
  forecast, counterattack and fort-hold progress are all on screen.
- The Ashen AI scores expected damage, kills, focus on the wounded and
  its own exposure, advances to ideal weapon range, and falls back when
  badly hurt. Balance was tuned with AI-vs-AI simulation (hero side won
  46/60 greedy-AI battles, ~10 rounds) so a thinking player is favored
  but careless positioning is punished.
- Seeded RNG only (mulberry32); no `Math.random`, no timestamps in any
  output. `main.ts` stages `game/` and `screenshots/` into
  `MAKEFUN_OUTPUT_DIR` (or `dist/`) and writes `dossier.json`;
  two runs produce byte-identical output.

## Layout

- `game/index.html` — the whole game (single file)
- `main.ts` — Node entry point described above
- `screenshots/` — title / movement / combat forecast / victory
- `vendor/makefun-game.ts` — official kit file
- `LICENSE` — MIT

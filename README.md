# Tidebound Tactics — turn-based grid battles on the saltmarsh

![Tidebound Tactics](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)
[![Rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/lixiong8703/tidebound-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![Reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/lixiong8703/tidebound-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

Command five tide-wardens on an 11×8 saltmarsh **grid**: blue tiles show each
unit's **move**, red foes sit inside its **attack range**, and the **turn
order** bar ranks every fighter by speed. Read the **combat forecast** before
you strike — damage, hit %, crit, flank bonus and the counterattack — then end
your turn and watch the husk host hunt your weakest warden. Clear all three
missions: the Drowned Causeway, the Reedbed Ambush and the Tide Tyrant.

## The wardens

| Warden | Class | Move | Range | Skill (3-round cooldown) |
|---|---|---|---|---|
| Bram | Knight | 4 | 1 | Shield Wall — +4 DEF |
| Lyra | Archer | 4 | 2–3 | Piercing Shot — range 2–4, ignores DEF |
| Noor | Tide Mage | 3 | 1–2 | Tide Nova — splash damage |
| Sella | Cleric | 4 | 1 | Mend — heal an ally for 14 |
| Pip | Scout | 6 | 1 | Second Wind — move and act again |

Enemies: husks, spitters (range 2–3), brutes, fast flanking wraiths, and the
58-HP Tide Tyrant boss. Terrain matters: **reedbed +2 DEF**, **high
shellbank +2 ATK**, **tide shrine +2 DEF/+1 ATK**; tide channels and black
rock block movement, plank bridges cross the water. Attacking a foe that
stands beside your ally grants **flank +2**; defenders **counterattack** if
you end inside their range. Forecast damage varies by ±1 when the blow lands
(crits deal 1.6×). Stars reward fast, bloodless victories.

## Play

Serve it first — `node serve.ts`, then open http://localhost:8080 — or open
`game/index.html` in desktop Chrome. No network requests, no libraries: one
self-contained Canvas 2D file with synthesised WebAudio sound.

- **Mouse:** click a warden → blue tile to move → red foe for the forecast →
  ATTACK. Buttons for skill, wait and end turn.
- **Keyboard:** arrows/WASD move the cursor, Enter selects/confirms, Tab
  cycles wardens, E ends the turn, Esc cancels.

## Hand-in

`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` into the output directory and writes `dossier.json` with the
kit's vendored `buildDossier`. Screenshots are real renders of the game's own
states (`?shot=cover|forecast|enemy|victory`).

MIT licensed. Original names, art and sounds; no commercial game copied.

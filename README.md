# ☾ Starledger

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/bailinlong1-collab/card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/bailinlong1-collab/card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

[![license](https://img.shields.io/badge/license-MIT-ffc857)](LICENSE)
[![no build step](https://img.shields.io/badge/build-none%20(static%20files)-4cc9f0)](#play)

A complete, original **deckbuilding card duel** in plain static files — no build
step, no network requests, no dependencies, no asset files. You are the
Ledger-Keeper: every duel is an account to settle. Pick a keepsake, win three
duels in a row, and draft a new card after each — your HP and deck carry over,
so greed early is paid for later.

![Title screen](screenshots/1-title.jpg)

## Play

Serve the `game/` folder with any static server and open it in desktop Chrome:

```sh
cd game && python3 -m http.server 8080
# then open http://localhost:8080
```

Or from the repository root: `node serve.ts` (Node 22).

**Mouse:** click a card to play it; menus and drafts are clickable.
**Keyboard:** `1`–`8` play a card from your hand · `E` end turn · `M` mute ·
`Esc` closes help.

## The duel

- **Three foes, telegraphed intents** — the Cinder Imp, the Tide Warden and the
  Eclipse Archivist always show their next move (attack value, shield, or
  growing strength), so every turn is a real decision: shield up, race, or set up.
- **A deck that grows** — start with 12 cards; after each duel draft 1 of 3
  rare cards (12 in the pool: burn, frost, exposed, thorns, multi-hit flurries,
  a 20-damage Comet Audit…) or skip the draft to mend 8 HP.
- **Keepsakes** — choose one of three run-long charms before the first duel:
  Ember Sigil (+3 on your first attack each turn), Tide Pearl (opening shield
  and a 6-card first hand), or Thorn Ledger (attackers take 3 back).
- **Status effects that interact** — Burn ticks down each turn, Frost weakens
  the incoming attack, Exposed makes a foe take +50% damage (and doubles Final
  Reckoning), Shield absorbs and then fades, Thorns punish every hit.
- **Combos** — play 3 cards in one turn for bonus damage and a drawn card,
  which makes 0-cost cards and draw engines genuinely exciting.
- **Score & endings** — damage, cards, turns, HP and duels settled feed a final
  score on both the win screen (*The Ledger Balances*) and the loss screen
  (*The Ink Runs Out*).
- **Procedural everything** — portraits are inline SVG, the starfield is canvas,
  and every sound (card plays, hits, heals, win/lose jingles) is synthesised
  with WebAudio. Nothing is loaded from the network; it plays fully offline.

![Mid-duel against the Tide Warden — burn and exposed stacked, intent showing](screenshots/2-battle.jpg)

| Win | Loss |
| --- | --- |
| ![Win screen](screenshots/3-win.jpg) | ![Loss screen](screenshots/4-loss.jpg) |

## Layout

- `game/index.html` — the whole game (markup, styles, logic, art, sound)
- `main.ts` — make.fun handoff: stages `game/` + `screenshots/`, writes `dossier.json`
- `serve.ts` — tiny static server for local play
- `screenshots/` — real renders of the game (title, battle, win, loss);
  `shots.json` lists the `?shot=` states they were taken from

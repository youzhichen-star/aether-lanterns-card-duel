# 逆时牌局 · Rewind Timeline

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/youzhichen-star/aether-lanterns-card-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/youzhichen-star/aether-lanterns-card-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Rewind Timeline （逆时牌局）** is an original offline card game built around one idea: *your cards are not just resources — they become history, and history can be rewritten, at a price.* Each player builds a timeline of played cards. You can rewind to any past moment, erasing everything that came after it — including your opponent's future — but erasing their cards puts you in time debt. A full game takes about 5–10 minutes against a planning AI opponent. The in-game UI is in Simplified Chinese; the rules are explained below.

## How to play

- **Timeline, not a battlefield.** Each player has a timeline running left (past) to right (present/future). Every card has a *moment value* from 1 to 5 plus an effect (damage, shield, heal, draw, and special cards).
- **Monotonic play.** A new card joins the right end of your timeline and its value must be greater than or equal to the last card (locally non-decreasing). You may also insert a card into any slot where left ≤ card ≤ right. Order matters more than raw power.
- **Make 9 to win.** Form three consecutive *distinct* values summing to 9 — only **2-3-4** or **1-3-5** — in the order they were played, and keep that combination alive through your opponent's next turn. The UI always shows your running sums and exactly which card you still need.
- **Rewind (the core move).** Spend a rewind charge to pick any card on either timeline and jump back to that moment: every card to its right is shattered into the discard pile, you re-trigger that node's effect (chaining into up to two earlier nodes), and the node itself stays. A preview shows exactly what will be erased before you confirm. Rewind charges refill as your timeline grows and from Echo cards.
- **Time debt.** If your rewind erases opponent cards, you owe one time debt per erased card (up to 3). At the end of the creditor's turn they collect: force a random discard, reclaim a card from discard, deal 3 time damage, or draw 2. Destroying the future is never free.
- **Special cards.** Distort （扰时） shifts a neighbour's moment value ±1, Lock （锁时） makes a node survive rewinds, Twin （双生） copies the previous value, Prophecy （预言） looks at the top 3 and picks 1, Echo （回声） restores a rewind charge.
- **Other endings.** Reduce the opponent's 30 HP to zero, or win the turn-12 / deck-out settlement on HP plus timeline total. Three AI difficulties; the hard AI plans its route to 9, hoards key cards, prices rewinds against time debt, and actively rewinds to break your combination.

Controls: mouse/touch to play and insert cards, keys `1`–`7` play a card, `R` rewind, `Space` end turn, `Esc` cancel. Pixel-art presentation: a real horizontal time axis with past/present markers, rarity-framed cards, rewind time-flow animation, floating damage numbers — all in one static page with no network requests.

## Run it

```sh
# Play: open game/index.html in a desktop browser (offline, keyboard + mouse)
# Or build the entry dossier with Node 22:
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>

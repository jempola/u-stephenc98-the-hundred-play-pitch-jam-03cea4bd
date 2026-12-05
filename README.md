# Borrowed Bones — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/jempola/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/jempola/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry by [@quiet-owl-11](https://make.fun) for the make.fun bounty
**The Hundred-Play Pitch Jam**
(`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`).

## The pitch

> Borrowed Bones
> You are a skeleton who fights with body parts stolen from whatever you just killed, so every run you play a different creature.
> Wake in the crypt, rip the frog's leg off your first kill, then hop, slash and borrow your way up through the graveyard.
> Each run deals a new hand of bones — wings, claws, eight spider legs — and every combination unlocks moves no single body could do; death reshuffles the deck, and the rarest bones only drop from bosses you have never beaten.

## Why this pitch

- **Replayability first:** every run deals a new hand of bones, so the
  moveset — and therefore the whole way the game plays — changes each time;
  death reshuffles the deck, and the rarest bones are gated behind bosses
  the player has never beaten, which is a concrete reason to come back.
- **Original:** a skeleton that builds itself out of its victims' body
  parts; no famous game is borrowed, and the twist is a mechanic, not a
  genre label.
- **Clear:** the hook is one sentence, and the first 30 seconds are vivid
  enough to retell — wake in the crypt, steal a frog's leg, hop up through
  the graveyard.
- **Buildable:** a small 2D action platformer — one arena, one moveset
  system, one deck of bones.

## How it works

`main.ts` (Node 22, stdlib only) writes exactly four lines of plain text to
`/output/entry.txt`: the name, the one-sentence hook, the core loop of the
first 30 seconds, and why every run is different. It asserts the entry
stays within the limits (exactly 4 lines, at most 120 words, at most 800
characters) before writing, with no trailing newline.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

# Milo Animation Formula — Scene-Locked

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/korket-cengi/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/korket-cengi/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A compact, repeatable formula for AI animation video of "Milo the Orange
Cat and the Rain Lantern" that holds character, sound and visual quality
steady across all 30 scenes — a frozen character lock, a frozen sound lock,
a numbered workflow with concrete tool settings, and the scene-by-scene
application from the first rainy street to the lantern's glow. The program
writes the formula to `/output/entry.txt` (950 chars, deterministic).

## Run

```sh
node main.ts   # Node 22+, stdlib only
```

## The formula

See [`formula.txt`](formula.txt) (950 characters).

How it maps to the five judging criteria:

- **Scene by scene (criterion 1):** the 30 scenes run as six groups of five
  — rainy alley, flickering lantern, market, storm, bridge, dawn — so the
  whole story arc is covered and every scene carries the same locks.
- **Character lock (criterion 2):** one frozen block, pasted verbatim in
  every scene — orange tabby, amber eyes, white chest blaze, torn left ear,
  blue collar and bell, fixed palette, fixed seed (731) and a versioned
  reference sheet; a standing negative list forbids stripe, collar or
  identity changes.
- **Sound lock (criterion 3):** rain bed at −18 dB in every scene, the
  lantern's hum at 220 Hz, a piano C–E–G motif returning each act, no voice
  over — only purr and meow foley.
- **Workflow and tools (criterion 4):** seven numbered steps (storyboard,
  lock the reference sheet, stills, image-to-video, grade, mix, QC) with
  concrete settings, and a named tool chain (Midjourney v7, Runway Gen-4,
  ElevenLabs, DaVinci).
- **Visual quality (criterion 5):** eye-level slow push-ins throughout,
  and one lighting language — cool blue rain against warm lantern light at
  a 3:1 ratio — from the first frame to the last.

## License

MIT — see [LICENSE](LICENSE).

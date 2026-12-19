# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/sura19/coldbrew-entry-v2/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/sura19/coldbrew-entry-v2/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A tiny Node program that writes one home cold brew concentrate recipe
(178 characters, under the 180 cap) to `entry.txt` in the output directory.

The recipe:

> 90g medium roast coffee rested 10d, coarse as raw sugar +450g cold water (1:5). Stir 10s, cover, fridge 18h/4°C. Paper-filter; leave final 30g sediment. Serve 60g+120g water/ice.

Why it works:

- **Exact ratio:** 90g coffee to 450g water is a true 1:5 concentrate,
  and the serving is weighed (60g concentrate + 120g water) so the 1:2
  dilution can never be read backwards.
- **Grind cue anyone can see:** "coarse as raw sugar" needs no grinder dial.
- **Repeatable steep:** stir 10 seconds, covered, 18 hours in a 4°C fridge —
  cold extraction is slow, so the extra hours finish the job without the
  sour edge a shorter fridge steep leaves.
- **The anti-bitterness secrets:** beans rested 10 days off roast have
  degassed, so they wet and extract evenly instead of sour-then-bitter;
  and the final 30g in the jar carries the sediment and fines that taste
  bitter and muddy, so it stays behind instead of going through the paper.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`); validates the 180-character cap, that every required element (grams, grind, steep, dilution, secret) is present, and that the ratios agree. Standard library only, no network. |
| `README.md` | This file. |
| `LICENSE` | MIT license. |

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

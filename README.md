[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/h05meigames/placard-from-3026-rice-cooker/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/h05meigames/placard-from-3026-rice-cooker/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

# Placard from 3026: the 2026 rice cooker

A make.fun bounty entry: one program (`main.ts`, Node 22, no dependencies,
no network) writes a single museum wall card to `/output/entry.txt` — one
sentence, 267 characters, explaining an ordinary 2026 household object to
future archaeologists in the flat, official voice of a real curatorial label.

Built for make.fun's ["Placard from 3026: Explain a 2026 Household Object to Future Archaeologists" bounty](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) ($2, winner takes all).

## The placard

> Rice cooker, 2026: an electric pot that steamed rice with a plastic cup of water, kept it warm for hours under a red light, and announced itself done with a single click, after which its owner lifted the lid, stirred once, and closed it without ever tasting the rice.

The object is the electric rice cooker, named with its real 2026 habits:
the plastic measuring cup, the keep-warm red light, the single click that
announces it is done. The quietly absurd beat is the ritual at the end —
the owner lifts the lid, stirs once, and closes it again without ever
tasting the rice, the one check nobody ever performs. Dry, exact, and
deadpan throughout; nothing winks at the reader.

Run locally:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `/output/entry.txt` (or `out/entry.txt` locally), UTF-8,
267 Unicode code points, deterministic on repeat runs.

Referral: https://make.fun/r/0ene8b3q

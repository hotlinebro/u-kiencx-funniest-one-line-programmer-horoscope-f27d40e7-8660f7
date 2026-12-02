# Funniest One-Line Programmer Horoscope

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/hotlinebro/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-8660f7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/hotlinebro/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-8660f7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

One-line horoscope for a programmer, written by `main.ts` to `/output/entry.txt`.

> Mercury retrograde means your deploy will fail at 3 a.m., but the on-call page will at least spell your name right this time.

The line sounds like a real horoscope until the last few words: star-sign framing, a forecast about the days ahead, real developer life (a deploy, an on-call page), and the sting lands at the end.

## Run

```sh
node main.ts
```

`main.ts` self-checks the gate first (1–159 characters, not only whitespace) and then writes `/output/entry.txt`.

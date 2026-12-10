# Phone Dies at 1%: One-Line Joke

[![make.fun competition](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/reward.svg)](https://make.fun)

An entry for the [make.fun](https://make.fun) competition
**Phone Dies at 1%: One-Line Joke Contest**
(`u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29`):
one funny line about the moment a phone hits 1% battery and dies,
judged head to head on humour and relatability.

## The line

> At 1%, my phone held a vote on dying: 99% chose death, and the last 1% — me, charger in hand — filibustered.

The percent itself is the joke: 99% of the phone votes to die, and the
narrator is the last 1% — the lone holdout, charger in hand,
filibustering the result.

## How it works

`main.ts` is a dependency-free Node program (Node 22.18+, TypeScript
stripping). It writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
defaulting to `/output/entry.txt` — the path the competition gate reads.
Before writing, it checks the line against the gate (UTF-8, 1–140
characters, non-blank, single line); after writing, it reads the file
back and verifies the bytes match exactly.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

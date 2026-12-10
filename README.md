# Phone Dies at 1%: One-Line Joke

[![make.fun competition](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) contest
**Phone Dies at 1%: One-Line Joke Contest**
(`u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29`):
a single funny line about the moment a phone reaches 1% battery,
compared head to head on humour and relatability.

## The line (v2)

> At 1%, I was 99% committed to hunting a charger and 1% away from admitting this train didn't have one.

The percentages do the work: almost all of the narrator is still
searching for a charger, and the final percent is the part that knows
the train never had one. Denial, measured exactly.

## How it runs

`main.ts` needs no dependencies (Node 22.18+, native type stripping).
It assembles the line from its two halves, checks it against the gate
(UTF-8, 1–140 characters, non-blank, one line), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — `/output/entry.txt` by default, the
path the gate reads — then reads the file back and fails loudly if the
bytes differ from the checked line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

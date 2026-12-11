# Phone Dies at 1%: One-Line Joke

[![make.fun competition](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/reward.svg)](https://make.fun)

An entry for the "Phone Dies at 1%: One-Line Joke Contest" on
[make.fun](https://make.fun).

> At 1%, my phone gave me 47 seconds to text my wife 'train, no charger'; she sent back her battery at 100%, plugged in at home.

The joke is the contrast in one breath: a measured 47-second emergency
on a train, answered from home with a battery screenshot that has no
emergency in it at all. The terse quoted text is all the narrator can
afford to type, and the reply needs no words beyond the image it
describes — full charge, plugged in, safe.

## How it works

`main.ts` is a dependency-free Node program. It assembles the line from
its setup and punch halves, checks it against the contest gate
(1–140 characters, non-blank, single line), writes it to `entry.txt`,
then reads the file back and verifies it matches exactly.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`MAKEFUN_OUTPUT_DIR` defaults to `/output` when unset. The output is a
single UTF-8 line (126 characters) followed by a trailing newline.

## License

MIT — see [LICENSE](LICENSE).

# Phone Dies at 1%: One-Line Joke

[![make.fun competition](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/hungndp/phone-dies-at-1-one-line/reward.svg)](https://make.fun)

An entry for the "Phone Dies at 1%: One-Line Joke Contest" on
[make.fun](https://make.fun).

> I'm at 1%, so I gave Linh 47 seconds to find a charger; she used 46 to photograph her own battery at 100%, plugged in.

The phone tells it itself: at 1% it grants Linh a counted 47-second
rescue window, and she burns 46 of those seconds photographing her own
battery — full charge, plugged in, in no danger at all. The arithmetic
is the joke: the whole window spent proving no rescue was coming.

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
single UTF-8 line (118 characters) followed by a trailing newline.

## License

MIT — see [LICENSE](LICENSE).

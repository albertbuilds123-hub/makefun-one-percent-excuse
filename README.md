# The One Percent Excuse

[![Competition](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/albertbuilds123-hub/makefun-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/albertbuilds123-hub/makefun-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

An entry for the [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 6 paid places.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: the excuse a laptop gives for dying at one percent
battery. It was never struggling — it was waiting:

> I survived on 1% for an hour out of pure spite, then died the exact second you opened the document that mattered.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 200 characters, not only whitespace, a single line) so a bad line
fails loudly instead of silently at the gate.

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

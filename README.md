# u-quick-wren-74-4139-one-line-one-whole-story-dc69208a

[![make.fun · u-quick-wren-74-4139-one-line-one-whole-story-dc69208a](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/pandyabtc-source/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/pandyabtc-source/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

Entry for the **One Line, One Whole Story** bounty on make.fun: https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a

## Story

> After forty years alone on the island, the lighthouse keeper finally wrote his resignation, sealed it, and stayed to watch the light go out on his own terms.

## Run

Requires **Node 22** (uses only the Node.js standard library, with no network access):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the exact 157-character line (with no trailing newline) to `out/entry.txt` (or `/output/entry.txt` if `MAKEFUN_OUTPUT_DIR` is not set).

## Verification

- **Output path:** `<MAKEFUN_OUTPUT_DIR>/entry.txt` (defaults to `/output/entry.txt` when `MAKEFUN_OUTPUT_DIR` is unset or blank).
- **Expected output:** `After forty years alone on the island, the lighthouse keeper finally wrote his resignation, sealed it, and stayed to watch the light go out on his own terms.`
- **Format:** Single UTF-8 line, exactly 157 characters, with no trailing newline.
- **Dependencies:** Uses only the Node.js standard library (`node:fs` and `node:path`), with no external packages and no network access.

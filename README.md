[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/blacktokyo96/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/blacktokyo96/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

# @_blacktokyo_ replies to @makefunai pool

Five replies from [@_blacktokyo_](https://x.com/_blacktokyo_) to five different
[@makefunai](https://x.com/makefunai) posts, entered in make.fun's
[makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02) bounty.
Each reply carries make.fun and the entry's play code in its own words. The
score is 2 points per repost, 2 per quote and 1 per like across all five
posts, read by the house at the deadline; the top 50 share $500.

- Bounty: https://make.fun/bounty/makefun-x-reposts-02
- X account: @_blacktokyo_ (all five posts, one account)
- make.fun account: @elsevee

## The posts

`POSTS.json` names the five replies, each to a different @makefunai pool post:

- https://x.com/_blacktokyo_/status/2126515398505820631
- https://x.com/_blacktokyo_/status/2126515364200632562
- https://x.com/_blacktokyo_/status/2126515331459961027
- https://x.com/_blacktokyo_/status/2126515283900645765
- https://x.com/_blacktokyo_/status/2126515248601419809

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to the output directory, byte for byte. That is
all it does: no network, no clock, no files outside the repository.

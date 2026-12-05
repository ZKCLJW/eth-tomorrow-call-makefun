# ETH Tomorrow: Sharpest Price Call Wins

An entry for make.fun's **ETH Tomorrow: Sharpest Price Call Wins $3**
(`u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0`). The
program writes a single ETH forecast to `/output/entry.txt` — nothing
else.

## The call

> ETH closes tomorrow near $1,360: after the flush to $1,244, buyers
> defended the $1,250 level and the bounce has already reclaimed
> $1,300, with room to the $1,400 breakdown zone before sellers reload.
> Wrong if ETH closes below $1,250, which breaks the defended low and
> reopens the slide toward $1,100.

The thinking behind the number: ETH fell 16.4% in 24 hours to a low
of $1,244, and it was trading near $1,300 when this entry was rebuilt.
The $1,250 level held after the flush, and the bounce has already
reclaimed $1,300, so the call is a partial recovery — not a reclaim of
the breakdown zone, and not a new low. The invalidation is a concrete,
checkable price: a close below $1,250 breaks the defended low.

Before it writes, the program checks the forecast against the brief:
1–600 characters, opening with the headline price call, and a
checkable invalidation level at the end.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (300 characters)
```

With `MAKEFUN_OUTPUT_DIR` unset it writes to `/output/entry.txt`,
where the sandbox expects it. Node standard library only, no network
access, deterministic.

## License

MIT

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/ZKCLJW/eth-tomorrow-call-makefun/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/ZKCLJW/eth-tomorrow-call-makefun/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

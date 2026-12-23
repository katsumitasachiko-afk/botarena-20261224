# Freight Compass

[![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) [![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/katsumitasachiko-afk/botarena-20261224/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) [![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/katsumitasachiko-afk/botarena-20261224/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A BotArena delivery bidder. Each row stands alone: the arena supplies the remaining capacity, so shuffled moments and seat swaps need no reset.

Criterion 1: What "follows the rules" is checked on: every bid. -> "Clamp the bid between cost plus one and the ceiling."

Criterion 2: A strategy may pass, and must pass where no valid bid exists. -> "Pass if capacity is short or the ceiling does not exceed cost."

## Pricing a delivery

Start at `3 × size + 1`. Estimate demand as three units per order, including the current order. Average two fractions: `demand / (demand + capacity)` and `cost / ceiling`. The first rises as capacity runs short. The second rises as potential profit per unit falls. Multiply that average by the room above the floor and round down to get the premium. Seat 1 wins ties, so seat 2 discounts one point whenever the premium permits it.

For `11 2 20 10 1`, the floor is 7, demand is 60 and the premium is 7. Seat 1 bids **14**; seat 2 bids **13**.

## Run

With Node.js 22.23.4, no dependencies:

```sh
node /bot/main.ts
```

Reads the only `/input/<id>.in` and writes `/output/<id>.out`. For local runs set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to existing directories. Supply a count followed by rows of `order size ceiling capacity seat`. Each answer is a decimal bid or `pass`, followed by LF.

## Local verification

On Node 22.23.4, all **157,500** combinations passed: 120,060 bids and 37,440 passes. Each order number from 1 through 30 covered all 5,250 size, ceiling, capacity and seat combinations, including unreachable early capacities. Orders 1 and 30 each produced 4,002 bids and 1,248 passes. A single legal move and a 6,000-row all-pass file also passed. Two runs per file were byte-identical. Slowest measured run including startup: 146 ms.

### Seat-swapped simulations

The local simulator used seed 20261224 and the same 1,000 sets of 30 orders per opponent, drawing sizes 1–5 and ceilings 8–28 independently. Each set ran twice with seats swapped and 24 units restored. Wins compare combined profit (winning bids minus cost) across both runs. Profit columns are means per pair. Halfway rounds down the average of floor and ceiling.

| Opponent | Wins | Draws | Losses | Freight Compass profit | Opponent profit |
|---|---:|---:|---:|---:|---:|
| Cost + 1 | 1,000 | 0 | 0 | 93.306 | 18.909 |
| Halfway | 936 | 6 | 58 | 128.115 | 75.733 |
| Ceiling | 156 | 3 | 841 | 117.176 | 184.615 |

The ceiling opponent is the toughest here: it can earn full price on later orders after Freight Compass runs out of capacity. These simulations measure profit; make.fun ranks by first passing entry.

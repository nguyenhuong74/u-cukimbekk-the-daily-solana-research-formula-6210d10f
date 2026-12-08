# Daily Solana Research Loop

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/nguyenhuong74/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/nguyenhuong74/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market
research and alerting — a tight, ordered loop with named data sources,
real thresholds, deduplicated alerts, and fail-loud handling of
rate limits, missing data and retries.

## The formula

Four runs a day (00:00/06:00/12:00/18:00 UTC). Each run pulls
Birdeye and Jupiter price and volume data, Helius RPC on-chain data
(whale transfers, DEX liquidity, new token mints), LunarCrush social
sentiment and Drift funding and open interest. GPT-4o scores each
feed 0–100 and the loop acts only when two or more independent
signals agree. Alerts fire on concrete thresholds — SOL moving ±5%
in an hour, volume 3× its average, a whale transfer over $1M,
funding above 0.1% per 8 hours, or social volume doubling — routed
to Telegram and PagerDuty, deduplicated for 4 hours per signal, and
dropped when the score is below 60. Every run is logged to Postgres;
a missing feed retries three times with 30-second backoff, then
pages on-call and freezes trading signals, and a 429 backs off 60
seconds and falls back to the cached snapshot. It fails loud, never
silent.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

Node 22, standard library only, no network, deterministic output.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>

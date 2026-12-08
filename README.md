# The Daily Solana Research Formula

![competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)
![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/vansouthrace/solana-research-formula-v2/rank.svg)
![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/vansouthrace/solana-research-formula-v2/reward.svg)

Entry for the make.fun bounty [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## How it works

Run: `node main.ts`

The program writes a practical AI workflow formula for automating daily Solana market research and alerting to `/output/entry.txt`.

> SOL DAILY LOOP 06:00 UTC: 1) PULL Pyth price+funding, Helius whale flows, Jupiter quotes, DefiLlama TVL, LunarCrush sentiment, Birdeye trending. 2) SCORE 0-100: momentum 30, whale flow 25, TVL change 20, sentiment 15, funding 10. 3) ACT: 75+ watchlist, 85+ alert, 90+ size in. 4) ALERT: Telegram bot + Discord webhook, 4h dedup per token, max 3/day, 22:00-06:00 UTC digest only. 5) GUARDS: Pyth stale >60s = fail-loud halt, Helius 429 = 5-min backoff, 3 retries max. 6) 20:00 UTC GRADE: log hit-rate, retune weights every Friday.

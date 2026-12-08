import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula: a practical AI workflow for automating
// daily Solana market research and alerting. Revised to close the gaps a
// quant would probe: a sixth source (Birdeye trending), quiet-hours digest
// routing, a retry cap on the backoff, and a named Friday retune cadence.
const entry =
  "SOL DAILY LOOP 06:00 UTC: 1) PULL Pyth price+funding, Helius whale flows, Jupiter quotes, DefiLlama TVL, LunarCrush sentiment, Birdeye trending. 2) SCORE 0-100: momentum 30, whale flow 25, TVL change 20, sentiment 15, funding 10. 3) ACT: 75+ watchlist, 85+ alert, 90+ size in. 4) ALERT: Telegram bot + Discord webhook, 4h dedup per token, max 3/day, 22:00-06:00 UTC digest only. 5) GUARDS: Pyth stale >60s = fail-loud halt, Helius 429 = 5-min backoff, 3 retries max. 6) 20:00 UTC GRADE: log hit-rate, retune weights every Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);

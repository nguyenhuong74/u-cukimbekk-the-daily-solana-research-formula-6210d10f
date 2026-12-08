// The Daily Solana Research Formula — writes the formula text to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic: same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `Daily Solana loop, 00:00/06:00/12:00/18:00 UTC:
1. Pull Birdeye+Jupiter price/volume, Helius RPC on-chain (whale >$500k, DEX liquidity, new mints), LunarCrush social, Drift funding/OI.
2. GPT-4o scores each feed 0-100; act only on 2+ independent signals agreeing.
3. Alert: SOL ±5%/1h, volume 3x avg, whale >$1M, funding >0.1%/8h, social 2x -> Telegram + PagerDuty; dedupe 4h/signal, drop score <60.
4. Log to Postgres; cache prices 5 min, Helius free tier; missing feed: retry 3x/30s, then page and freeze signals; 429: backoff 60s, use cached snapshot. Fail loud, never silent.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");

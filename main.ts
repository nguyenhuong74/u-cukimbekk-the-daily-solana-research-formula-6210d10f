// The Daily Solana Research Formula — writes the formula text to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic: same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate limits: the entry must be non-empty and at most 600 characters.
const MAX_FORMULA_CHARS = 600;
const MIN_SIGNAL_SCORE = 60;

// Each step of the research loop is a named constant so the formula reads
// as the pipeline it is: collect -> score -> alert -> log. Joining with
// newlines reproduces the original single-string text byte for byte.
const HEADER =
  "Daily Solana loop, 00:00/06:00/12:00/18:00 UTC:";

const STEP1 =
  "1. Pull Birdeye+Jupiter price/volume, Helius RPC on-chain (whale >$500k, DEX liquidity, new mints), LunarCrush social, Drift funding/OI.";

const STEP2 =
  "2. GPT-4o scores each feed 0-100; act only on 2+ independent signals agreeing.";

const STEP3 =
  `3. Alert: SOL ±5%/1h, volume 3x avg, whale >$1M, funding >0.1%/8h, social 2x -> Telegram + PagerDuty; dedupe 4h/signal, drop score <${MIN_SIGNAL_SCORE}.`;

const STEP4 =
  "4. Log to Postgres; cache prices 5 min, Helius free tier; missing feed: retry 3x/30s, then page and freeze signals; 429: backoff 60s, use cached snapshot. Fail loud, never silent.";

const FORMULA = [HEADER, STEP1, STEP2, STEP3, STEP4].join("\n");

// Fail loud, never silent: refuse to write an empty or over-limit entry.
if (FORMULA.length === 0 || FORMULA.length > MAX_FORMULA_CHARS) {
  throw new Error(
    `Formula must be 1-${MAX_FORMULA_CHARS} chars, got ${FORMULA.length}`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");

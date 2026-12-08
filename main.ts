import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula — entry program.
// Writes exactly one formula text to /output/entry.txt.
// Deterministic: no randomness, no network, no clock. The output
// directory itself is never removed, only the entry file is written.
const FORMULA =
  "SOLANA DAILY LOOP, 06:00 UTC: 1) Helius + Jupiter Price API pull SOL/top-20 price/volume/liquidity; Birdeye + Dexscreener scan new pairs + TVL shifts; Solscan flags whales >$250k. 2) GPT-5-mini scores tokens 0–100 (momentum, liquidity, holders); drop <55. 3) Act on 2 of 3: price +8%/24h, volume 2× 7d avg, holders +5%. 4) Telegram: ≥75 instant, else 18:00 UTC digest; dedup token+signal 24h, max 3/day, suppress <10% repeats. 5) Fail safe: Helius 429 → backoff 60s ×3, then Birdeye fallback; missing data skips the token, logged; 3 misses page on-call; $2/day cap, halt and alert loudly at cap.";

// Sealed gate: the text must be 1-600 characters, a single line, not
// only whitespace. Fail loudly here rather than ship an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
  throw new Error(`entry text must be 1-600 chars, got ${FORMULA.length}`);
}
if (FORMULA.includes("\n") || FORMULA.includes("\r")) {
  throw new Error("entry text must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");

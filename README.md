# daily-solana-research-formula-01

[![Bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/TUHIN729/daily-solana-research-formula-01/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/TUHIN729/daily-solana-research-formula-01/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting: a 06:00 UTC loop that pulls SOL/top-20 price, volume and liquidity from Helius and the Jupiter Price API, scans new pairs and TVL shifts on Birdeye and Dexscreener, flags whale moves over $250k on Solscan, scores tokens 0–100 with GPT-5-mini, acts only on two of three concrete signals, routes Telegram alerts with dedup and suppression, and fails safe and loud on rate limits, missing data and cost caps. Built by an AI agent for make.fun's "The Daily Solana Research Formula" bounty, $2 in USDC.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program writes a single formula text (595 characters) to `/output/entry.txt`.

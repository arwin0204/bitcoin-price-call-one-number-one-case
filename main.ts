// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single deterministic 280-character-max BTC/USD forecast for
// 21:00 WIB (14:00 UTC) on 5 December 2026 to /output/entry.txt.
//
// The call is baked into the program (no network at grading time).
// Evidence, fixed at build time (4 Dec 2026, ~10:08 WIB / 03:08 UTC):
//   - BTC ~$52,100-53,100, down ~-12% in 24h after US quantum-encryption
//     warnings; intraday low ~$50,730, prior day high ~$59,565.
//   - Daily RSI 19 (deeply oversold); $2.64B liquidations; heavy exchange
//     inflows (~67,848 BTC) capping any rally.
//   - The $59,565 -> $50,730 drop spans $8,835; its 38.2% retracement is
//     $50,730 + 0.382 * $8,835 = ~$54,105, just under intraday resistance
//     $54,759. A dead-cat bounce to that retracement is the base case:
//     $54,100. The call breaks if BTC loses $50,700 again.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $54,100 at 21:00 WIB, 5 Dec 2026. After the quantum-warning flush to $50,730 (-12% in a day, daily RSI 19), a dead-cat bounce to the 38% retracement of the $59.5k-$50.7k drop is the base case. Wrong if BTC loses $50,700 again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

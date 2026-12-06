// one-liner-gold-bitcoin-year: gold or Bitcoin — the better store of value
// one year from today, with a reason, in one line. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one pick, one reason, and an honest nod to the risk —
// the trade-off lands in a single pass.
const LINE =
  "Bitcoin: its 21M cap beats gold's endless mines, even if the next year tests your stomach before it tests your wallet.";

// The gate: 1 to 140 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-140 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);

// make.fun entry — "Apakah semua air sama?"
// Writes one line of text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const ENTRY =
  "Tidak. Rumusnya sama-sama H2O, tapi air banjir datang tanpa diundang, air PDAM sudah dibayar pun tak datang-datang.";

// Gate guard: 1 to 140 characters, not only white space, exactly one line.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is empty or only white space");
  if (chars < 1 || chars > MAX_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, cap is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
}

assertGate(ENTRY);

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");

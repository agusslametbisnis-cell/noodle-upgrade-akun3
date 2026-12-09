// One Instant Noodle Pack, One Genius Upgrade — entry for
// make.fun competition u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
//
// Writes ONE line (<= 180 characters) describing the single best upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Crack a soft egg over the noodles, swirl in chili crisp and a squeeze of lime, and the cheap packet tastes like a hawker-stall bowl.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space, on a single line. Refuse to write an
// entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-180`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// One sentence: exactly one sentence-ending mark, at the end.
if ((LINE.match(/[.!?]/g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be a single sentence");
}
// A real sentence, not a fragment: at least ten words describing the upgrade.
if (LINE.trim().split(/\s+/).length < 10) {
  throw new Error("entry must be a full sentence describing the upgrade");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

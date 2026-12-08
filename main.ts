import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// The hook: one sharp, honest line — a real modest prize ($2), a tiny ask
// (one program, one line), and a reason to act now instead of later.
const HOOK_LINE =
  "One program, one line, $2 waiting — make.fun pays real USDC for a sentence you'd type anyway, so ship it now before someone funnier does.";

// The gate is a hard 1–160 character limit; fail loudly rather than
// submitting an entry that would be rejected for length.
if (HOOK_LINE.length < 1 || HOOK_LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${HOOK_LINE.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  path.join(path.dirname(fileURLToPath(import.meta.url)), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), HOOK_LINE, "utf8");

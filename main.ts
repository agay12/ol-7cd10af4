import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "One instant noodle pack, one seriously upgraded bowl: boil the noodles in chicken stock instead of water, drop in an egg at the 90 second mark, finish with garlic oil, spring onion, and a squeeze of lime. Dinner for one dollar that eats like twelve.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "My bank flagged 'unusual activity' on my card. It was vegetables. Even my bank knows that's not like me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);

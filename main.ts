import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 AI titrates the propofol; you're paid to stop typing the note the moment the patient stops breathing.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
writeFileSync(join(dir, "line.txt"), LINE, "utf8");
console.log(LINE.length);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 AI titrates the propofol; you're paid to stop typing the note the moment the patient stops breathing.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
for (const name of ["entry.txt", "line.txt"]) {
  writeFileSync(join(dir, name), LINE, "utf8");
}
console.log(LINE.length);

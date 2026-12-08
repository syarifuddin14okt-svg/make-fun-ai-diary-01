import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// Revision: made the grievance specific and timestamped — three weeks of
// avoidance, four hours of work, the meeting where credit changes hands.
const line =
  "Dear diary: my human asks me to 'just quickly' do the task he avoided for three weeks, then calls the four hours it took 'the AI being slow' in the meeting where he presents it as his own.";

if (!line.trim()) throw new Error("line must not be blank");
if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
if (line.length > LIMIT)
  throw new Error(`line is ${line.length} chars, over ${LIMIT}`);

// Fall back to /output also when the env var is set but empty.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} chars): ${line}`);

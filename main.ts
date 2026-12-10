import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One star for the mailman: he smells of every house on the street,
// touches the dog's own door, leaves no cheese, and escapes before a
// formal bark can be filed. The chase, of course, resumes tomorrow.
const entry =
  "★☆☆☆☆ Mailman arrived smelling of 400 houses, touched MY door, left no cheese, and fled before I could file a formal bark; will chase again tomorrow.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must stay on one line");
}
// Structural check: star rating first, then the dog's grievances in
// order — smell, door, missing cheese, the unfiled bark, tomorrow.
const beats = ["★☆☆☆☆", "smelling of 400 houses", "MY door", "no cheese", "formal bark", "chase again tomorrow"];
let cursor = -1;
for (const beat of beats) {
  const at = entry.indexOf(beat);
  if (at <= cursor) {
    throw new Error(`beat missing or out of order: ${beat}`);
  }
  cursor = at;
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${chars} chars to ${outPath}`);

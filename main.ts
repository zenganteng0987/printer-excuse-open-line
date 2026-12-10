import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Two minutes before the deadline, the printer read my 47-page report, printed 'Needs work,' and refused to be associated with it.";

const destinations = ["/output/entry.txt", "out/entry.txt"];
let saved = false;

for (const destination of destinations) {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, excuse + "\n", "utf8");
    saved = true;
    break;
  } catch {
    // Fall back to a local output folder.
  }
}

if (!saved) {
  throw new Error("Could not write entry.txt");
}

console.log(excuse);

const fs = require("node:fs");
const path = require("node:path");

const entry =
  "Two minutes before the deadline, the printer didn't die—it unionized, demanded weekends and toner, and held my 47-page report hostage.";

const targets = ["/output/entry.txt", "out/entry.txt"];
let written = false;

for (const target of targets) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, entry + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Fall through to the local output path.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt");
}

console.log(entry);

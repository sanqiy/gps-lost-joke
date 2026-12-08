// One joke line, spoken by a GPS unit to a driver who is completely lost.
// The line is written to /output/entry.txt for the judge and printed to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 500 feet, turn left at the cow. I have no idea where we are, but I'm saying it in my confident voice, so let's both pretend this was the plan.";

// Guard: the gate only accepts UTF-8 text of 1 to 200 characters, one line.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`joke line must be a single line of 1-200 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, in the alarm clock's own voice: it did ring, and the owner
// snoozed, threw, and blamed it anyway. The twist lands at the end.
const excuse =
  "I rang at 7 — you snoozed me nine times, threw me across the room, and called me broken. You didn't oversleep; you won.";

// Fail loudly rather than ship a line the gate would refuse: the sealed
// scorer takes UTF-8 text of 1-200 characters, not only white space, and
// the brief wants one line with no links.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) {
    problems.push("line is blank");
  }
  if (text.length < 1 || text.length > 200) {
    problems.push(`length ${text.length} is outside 1-200 characters`);
  }
  if (/[\r\n]/.test(text)) {
    problems.push("line contains a line break");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    problems.push("line contains a link");
  }
  if (problems.length > 0) {
    console.error(`invalid excuse: ${problems.join("; ")}`);
    process.exit(1);
  }
}

validate(excuse);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, excuse + "\n", "utf8");
console.log(excuse);

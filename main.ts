import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice: one line of terrible advice from the fridge
// itself. The setup is a hiding spot every household recognises — the
// chocolate stashed where nobody looks — and the payoff is the fridge
// vouching for the kale drawer as a vault, because in this house nobody has
// ever voluntarily opened it. Short, specific, in the fridge's own helpful
// voice, and it lands in one read.
const line =
  "Hide the chocolate behind the kale — in this house, that's basically a vault.";

// The gate only accepts 1–280 characters: refuse to write an entry the
// judge would never see rather than silently submitting an invalid one.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line is ${line.length} chars, outside the 1–280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
console.log(line);

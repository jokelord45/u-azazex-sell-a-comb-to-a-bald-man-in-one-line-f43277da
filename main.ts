import { mkdirSync, writeFileSync } from "node:fs";

// REVISED: the draft sold the shine but rambled. This one is a straight
// pitch — price up front, an unbreakable guarantee, and the joke lands in
// the last clause: a mirror envying a bald head's shine.
const line =
  "Two dollars, sir, and this comb guarantees you'll never have a bad hair day again — zero tangles, zero frizz, just a shine your mirror will envy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

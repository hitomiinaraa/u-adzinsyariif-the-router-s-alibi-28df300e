// A blinking box confesses at the worst possible second.
// The joke lands because the alibi doubles as a character flaw.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I dropped your job interview right after you said 'I'm a team player' — I needed to prove I'm not.";

mkdirSync("/output", { recursive: true });
// Revision pass: output wording left untouched on purpose.
writeFileSync("/output/entry.txt", line, "utf8");

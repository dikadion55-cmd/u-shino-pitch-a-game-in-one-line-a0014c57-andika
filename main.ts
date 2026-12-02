// u-shino-pitch-a-game-in-one-line-a0014c57 — entry by @andika (minggirlomiskin)
// Writes ONE original one-line game pitch (<=140 chars) to /output/entry.txt.
// The pitch names the game and its hook and paints a single concrete moment
// of play: a moth stealing lamplight to survive until dawn.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "MOTHLIGHT: you're the last moth in a city of lamps, stealing light to keep your wings glowing while dawn hunts you down.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`Wrote ${pitch.length} chars to /output/entry.txt`);
console.log(pitch);

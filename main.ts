import { mkdirSync, writeFileSync } from "node:fs";

// Rename the Planet — exactly one line, under 200 characters.
// Judge brief (kit RULES.txt): one funny new name for a planet in our solar
// system plus the why, in the same breath. Weighed: the name and why land
// together as a joke on first read (the laugh from the idea, not a pun on
// the planet's real name), the why earns the name from that planet's own
// traits, freshness, then tightness — every word doing work.
// The idea: Saturn's rings are not jewellery, they are the solar system's
// lost-luggage carousel — billions of ice chunks circling forever, and the
// punchline lands at the end: nobody ever collects theirs. No pun on
// "Saturn" itself; the joke would fit no other planet, because only Saturn
// wears the rings. 115 characters, 117 bytes UTF-8 (one em dash).
export const LINE =
  "Rename Saturn 'Baggage Claim' — its rings are a million suitcases circling forever and nobody ever collects theirs.";

// The gate allows 1..200 characters and exactly one line: refuse to write
// an invalid entry rather than ship a file the judge never sees. Also
// refuse leading/trailing whitespace — a stray space would count against
// the 200-character budget and look sloppy on the bounty page. And refuse
// a line that forgot its own job: it must name the planet and carry the
// new name in quotes, or the judge has nothing to laugh at.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE !== LINE.trim()) {
  console.error(`invalid entry: ${LINE.length} chars`);
  process.exit(1);
}
if (!LINE.includes("Saturn") || !LINE.includes("'Baggage Claim'")) {
  console.error("invalid entry: must name Saturn and its new name");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);

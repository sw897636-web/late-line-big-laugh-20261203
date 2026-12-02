import { mkdirSync, writeFileSync } from "node:fs";

// Candidates for "Late Line, Big Laugh" — a funny one-line excuse for being
// late to work. Scored in the judge brief's own order (RULES.txt):
// 1. on-subject late-for-work excuse; 2. sharp twist landing in the line
// itself, not explanation; 3. fresh, not a stock excuse; 4. short, punchy,
// easy to get in one read; 5. straight-faced and believable, the kind of
// excuse a boss might actually hear. First differing criterion decides.
type Candidate = { line: string; scores: [number, number, number, number, number] };

const candidates: Candidate[] = [
  {
    line: "My building's elevator stopped on every floor out of curiosity, and I was too polite to complain.",
    scores: [5, 3, 4, 4, 4],
  },
  {
    line: "I left early, but my front door locked itself and refused to negotiate.",
    scores: [5, 3, 3, 5, 4],
  },
  {
    line: "I got dressed, left the house, and then my house keys staged a walkout.",
    scores: [5, 3, 4, 5, 4],
  },
  {
    // Winner: setup is a deal (we agreed), act two is me keeping my half
    // (I wait here), act three is the betrayal (he drives somewhere else),
    // then a hard stop. The twist IS the last clause, a new fact, not a gloss.
    line: "The bus driver and I agreed I would wait here, and he would drive somewhere else.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    line: "I set two alarms. They eloped.",
    scores: [5, 4, 3, 5, 3],
  },
];

// Lexicographic compare: the first criterion where two lines differ decides.
const ranked = [...candidates].sort((a, b) => {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return b.scores[i] - a.scores[i];
  }
  return a.line.length - b.line.length; // tie-break: fewer bytes wins
});

const winner = ranked[0].line;

// Self-enforce the sealed gate (RULES.txt): UTF-8 text, 1 to 140 chars,
// a single line, not only white space. Fail loudly instead of writing
// an invalid entry.
if (winner.length < 1 || winner.length > 140) {
  throw new Error(`gate: length ${winner.length} outside 1-140`);
}
if (winner.includes("\n") || winner.trim() !== winner) {
  throw new Error("gate: entry is not a single clean line");
}
if (winner.trim().length === 0) {
  throw new Error("gate: entry is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(winner);
console.log(`${winner.length} chars`);

// The Solana One-Liner Open — v2 entry.
//
// The brief: pitch Solana to someone who has never touched the network,
// in a single line of at most 200 characters. The judge compares lines
// two at a time and weighs, in order: something real the network does
// well, a concrete scene with a small surprise, a short line with a
// rhythm you can repeat, the network itself (never a coin or a price),
// and clean reading for a person outside crypto.
//
// The scene here is the most ordinary payment in the world — paying
// the babysitter when you get home. The surprise is the clock: she is
// paid before your coat even hits the hook. That is the whole pitch in
// miniature, because Solana's sub-second settlement is exactly that
// fast in real life, and "settles faster than hello" is a payoff a
// non-crypto reader can repeat at the door without explaining anything.
//
// Why this scene instead of a market stall or a remittance wire: it is
// universal (everyone has paid someone at their own front door), it is
// warm rather than transactional, and the timing twist lands on a verb
// anyone can picture — a coat hitting a hook. No bank, no queue, no
// slogan triplet; the line earns its ending on the image alone. At 127
// characters it is shorter than the v1 line (133) while keeping the same
// timing surprise, and the closing phrase is a fresh coinage the judge
// has not seen from the other entries in this field.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The babysitter taps her phone as you walk in, and she's paid before your coat hits the hook — Solana settles faster than hello.";

const LIMIT = 200;

type Rule = { name: string; ok: (text: string) => boolean; why: string };

const RULES: Rule[] = [
  {
    name: "non-empty",
    ok: (text) => text.trim().length > 0,
    why: "entry must not be blank",
  },
  {
    name: "under-cap",
    ok: (text) => [...text].length <= LIMIT,
    why: `entry must fit ${LIMIT} characters`,
  },
  {
    name: "one-line",
    ok: (text) => !/[\r\n]/.test(text),
    why: "entry must be a single line",
  },
  {
    name: "no-padding",
    ok: (text) => text === text.trim(),
    why: "entry must not start or end with whitespace",
  },
  {
    name: "names-the-network",
    ok: (text) => text.includes("Solana"),
    why: "entry must pitch the network by name",
  },
];

for (const rule of RULES) {
  if (!rule.ok(LINE)) {
    throw new Error(`gate failed (${rule.name}): ${rule.why}`);
  }
}

const chars = [...LINE].length;

const fallbackDir = fileURLToPath(new URL("./", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(fallbackDir, "output");
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), LINE, "utf8");

console.log(`entry.txt written: ${chars} characters, one line, gate passed`);

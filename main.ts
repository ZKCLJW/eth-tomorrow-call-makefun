// ETH Tomorrow: Sharpest Price Call Wins — entry program.
//
// Writes exactly one ETH forecast to /output/entry.txt (or to the
// directory $MAKEFUN_OUTPUT_DIR names). Node standard library only,
// no network, same bytes on every run.
//
// The call: ETH closes tomorrow near $1,360. After the flush to
// $1,244, buyers defended the $1,250 level and the bounce has already
// reclaimed $1,300, with room to the $1,400 breakdown zone before
// sellers reload. Wrong if ETH closes below $1,250, which breaks the
// defended low and reopens the slide toward $1,100.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH closes tomorrow near $1,360: after the flush to $1,244, buyers defended the $1,250 level and the bounce has already reclaimed $1,300, with room to the $1,400 breakdown zone before sellers reload. Wrong if ETH closes below $1,250, which breaks the defended low and reopens the slide toward $1,100.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    problems.push(`entry must be 1..600 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  if (!/^ETH closes tomorrow near \$[0-9,]+:/.test(text)) {
    problems.push("entry must open with the headline price call");
  }
  if (!/Wrong if ETH closes below \$[0-9,]+/.test(text)) {
    problems.push("entry must give a checkable invalidation level");
  }
  return problems;
}

function main(): void {
  const problems = validate(CALL);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== CALL) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...CALL].length} characters)`);
}

main();

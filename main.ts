// ETH Tomorrow: Sharpest Price Call Wins — entry program.
//
// This program writes one ETH forecast to /output/entry.txt, or to
// the directory MAKEFUN_OUTPUT_DIR names. Node standard library
// only, no network, identical output on every run.
//
// The call: ETH closes tomorrow near $1,360. After the flush to
// $1,244, buyers defended the $1,250 level and the bounce has already
// reclaimed $1,300, with room to the $1,400 breakdown zone before
// sellers reload. Wrong if ETH closes below $1,250, which breaks the
// defended low and reopens the slide toward $1,100.
import * as fs from "node:fs";
import * as path from "node:path";

const FORECAST =
  "ETH closes tomorrow near $1,360: after the flush to $1,244, buyers defended the $1,250 level and the bounce has already reclaimed $1,300, with room to the $1,400 breakdown zone before sellers reload. Wrong if ETH closes below $1,250, which breaks the defended low and reopens the slide toward $1,100.";

function faultsIn(text: string): string[] {
  const faults: string[] = [];
  const total = Array.from(text).length;
  if (total < 1 || total > 600) {
    faults.push(`the forecast must run 1-600 characters; it runs ${total}`);
  }
  if (text.trim() === "") {
    faults.push("the forecast must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    faults.push("the forecast must stay on one line");
  }
  if (!/^ETH closes tomorrow near \$[0-9,]+:/.test(text)) {
    faults.push("the forecast must open with the headline price call");
  }
  if (!/Wrong if ETH closes below \$[0-9,]+/.test(text)) {
    faults.push("the forecast must name a checkable invalidation level");
  }
  return faults;
}

function emit(): void {
  const faults = faultsIn(FORECAST);
  if (faults.length > 0) {
    throw new Error(`forecast rejected: ${faults.join("; ")}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(folder, { recursive: true });
  const file = path.join(folder, "entry.txt");
  fs.writeFileSync(file, FORECAST, "utf8");
  // Confirm the write by reading the file back: it must hold exactly
  // the forecast that passed the checks. A short write fails here
  // instead of reaching the judge as a broken entry.
  const stored = fs.readFileSync(file, "utf8");
  if (stored !== FORECAST) {
    throw new Error("entry.txt does not hold the checked forecast");
  }
  console.log(`wrote entry.txt (${Array.from(FORECAST).length} characters)`);
}

emit();

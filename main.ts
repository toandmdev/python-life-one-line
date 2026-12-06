// Best One Line of Python. Writes one line to /output/entry.txt.
// Chosen over a quine and a duplicate-file finder: a real Life step, and it proves itself by printing True.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "import itertools as I,collections as C;f=lambda L:{c for c,n in C.Counter((x+i,y+j) for x,y in L for i,j in I.product((-1,0,1),repeat=2) if i|j).items() if n==3 or n==2 and c in L};g={(1,0),(2,1),(0,2),(1,2),(2,2)};print(f(f(f(f(g))))=={(x+1,y+1) for x,y in g})";

// The gate: UTF-8 text of 1 to 500 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 500 || line.trim() === "") {
  throw new Error(`entry must be 1-500 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);

// One Line Only: The Late-for-Work Excuse Contest — make.fun entry.
// Writes one late-for-work excuse (1-120 chars) to entry.txt in the
// output directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from 12 candidates by pairwise tournament against the judge
// brief (on-subject, twist, sounds said at the office door, one concrete
// detail, fresh angle). The winner makes the office door itself the
// obstacle: it face-scans the worker, decides he looks like someone who
// works from home, and refuses to let him in. It names the lateness and the
// workplace, lands the twist on the door acting as a bouncer, reads
// exactly like something said straight-faced to a manager holding that
// same door open, and steers clear of traffic, alarms, flat tyres and
// the manager-blame email angle the field already uses.
const ENTRY =
  "Sorry I'm late — the front door scanned my face, decided I work from home, and refused to let me in.";

// Gate guard: the sealed scorer accepts 1-120 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry length ${chars} outside gate 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

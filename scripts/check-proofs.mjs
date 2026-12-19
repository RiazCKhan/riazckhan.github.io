// P10: every check (AC-xx.n) listed in a spec has a row in a "proven to fail" (P6) table.
// Reads docs/spec/*.md: check IDs come from "- [ ] AC-…" (not built yet) and "- [x] AC-…" (built) lines; proofs from table rows in the
// sections headed "…proven to fail…". Rows may list ranges and short forms: "AC-03.15–.19, .32".
import { readdirSync, readFileSync } from 'node:fs';

const specs = readdirSync('docs/spec').filter((f) => /^\d\d-.*\.md$/.test(f)).map((f) => readFileSync(`docs/spec/${f}`, 'utf8'));
const listed = new Set(), proven = new Set();

for (const text of specs) {
  for (const m of text.matchAll(/^- \[[ x]\] (AC-\d\d\.\d+[a-z]?) /gm)) listed.add(m[1]);
  // Every table row after a "proven to fail" heading, up to the next heading.
  for (const sec of text.split(/^## /m).filter((s) => /proven to fail/i.test(s.split('\n')[0]))) {
    for (const row of sec.split('\n').filter((l) => l.startsWith('| AC-'))) {
      const cell = row.split('|')[1];
      let file = null, lastN = 0;
      // Tokens: "AC-03.15", ".19", "–.19" (range end). A short form ".n" belongs to the last full ID's file;
      // a range runs from the number written just before the dash.
      for (const t of cell.matchAll(/AC-(\d\d)\.(\d+)([a-z]?)|(–|-)\.?(\d+)|\.(\d+)/g)) {
        if (t[1]) { file = t[1]; lastN = +t[2]; proven.add(`AC-${file}.${t[2]}${t[3]}`); }
        else if (t[5] && file) { for (let n = lastN + 1; n <= +t[5]; n++) proven.add(`AC-${file}.${n}`); lastN = +t[5]; }
        else if (t[6] && file) { lastN = +t[6]; proven.add(`AC-${file}.${t[6]}`); }
      }
    }
  }
}

// Checks planned for a later section are listed in specs but not yet built.
// Add an ID here only while its section is waiting to be built. Section 8 (go-live, 08) waits for Riaz's real content (D81).
const planned = new Set(['AC-08.10', 'AC-08.11', 'AC-08.12', 'AC-08.13']);
// A planned check marked built ("[x]") must leave the planned set and get its proof row.
const builtButPlanned = specs.flatMap((t) => [...t.matchAll(/^- \[x\] (AC-\d\d\.\d+[a-z]?) /gm)].map((m) => m[1])).filter((id) => planned.has(id));
if (builtButPlanned.length) {
  console.error(`Checks marked built but still planned (P10):\n- ${builtButPlanned.join('\n- ')}`);
  process.exit(1);
}
const missing = [...listed].filter((id) => !proven.has(id) && !planned.has(id));
if (missing.length) {
  console.error(`Checks with no proof row (P10):\n- ${missing.join('\n- ')}`);
  process.exit(1);
}
console.log(`Proof check passed: ${listed.size - planned.size} checks, each with a proof row (${planned.size} planned).`);

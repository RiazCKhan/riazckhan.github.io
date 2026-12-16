// P10: every check (AC-xx.n) listed in a spec has a row in a "proven to fail" (P6) table.
// Reads docs/spec/*.md: check IDs come from "- [ ] AC-…" lines; proofs from table rows in the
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
      let file = null;
      // Tokens: "AC-03.15", ".19", "–" (range). A short form ".n" belongs to the last full ID's file.
      for (const t of cell.matchAll(/AC-(\d\d)\.(\d+[a-z]?)|(–|-)\.?(\d+)|\.(\d+)/g)) {
        if (t[1]) { file = t[1]; proven.add(`AC-${file}.${t[2]}`); }
        else if (t[4] && file) { // range end: fill from the previous number
          const last = [...proven].filter((id) => id.startsWith(`AC-${file}.`)).map((id) => parseInt(id.split('.')[1])).pop();
          for (let n = last + 1; n <= +t[4]; n++) proven.add(`AC-${file}.${n}`);
        } else if (t[5] && file) proven.add(`AC-${file}.${t[5]}`);
      }
    }
  }
}

// Checks planned for a later section are listed in specs but not yet built.
const planned = new Set(['AC-05.1', 'AC-05.2', 'AC-05.3', 'AC-05.4', 'AC-05.5', 'AC-05.6', 'AC-05.7', 'AC-05.8', 'AC-05.12']);
const missing = [...listed].filter((id) => !proven.has(id) && !planned.has(id));
if (missing.length) {
  console.error(`Checks with no proof row (P10):\n- ${missing.join('\n- ')}`);
  process.exit(1);
}
console.log(`Proof check passed: ${listed.size - planned.size} checks, each with a proof row (${planned.size} planned).`);

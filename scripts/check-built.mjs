// Checks the built site (07): every page has at most one top-level heading, the window title.
// Content headings start at "##"; checking the built HTML catches every way Markdown writes a top-level
// heading ("# ", "===" underlines, indented, in quotes) and ignores code blocks, which are escaped.
// Usage: node scripts/check-built.mjs <built folder>. Exits with an error so the build stops.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) throw new Error('Pass the built folder, e.g. dist');
const pages = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? pages(p) : p.endsWith('.html') ? [p] : [];
});

const problems = [];
for (const page of pages(dir)) {
  const n = (readFileSync(page, 'utf8').match(/<h1[\s>]/g) ?? []).length;
  if (n > 1) problems.push(`${page}: ${n} top-level headings; content headings start at "##" (a "# " heading or a "===" underline makes another)`);
}
if (problems.length) {
  console.error('Built-site check failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`Built-site check passed (${pages(dir).length} pages in ${dir}).`);

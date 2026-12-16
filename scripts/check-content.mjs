// Content checks the schema can't do (06, 07): every file needs body text (D38, D39, D40, D65),
// no two projects may share an `order` (D41), and no `# ` heading (the window title is the only one, 07). Exits with an error so the build stops.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.CONTENT_DIR ?? 'src/content';
const problems = [];

const split = (file) => {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { front: m[1], body: m[2] } : { front: '', body: text };
};
const mdIn = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => join(dir, f)) : []);

const files = [...mdIn(join(base, 'projects')), ...mdIn(join(base, 'posts')), join(base, 'about.md'), join(base, 'resume.md')];
for (const f of files) {
  if (!existsSync(f)) { problems.push(`${f}: missing`); continue; }
  const { body } = split(f);
  if (body.trim() === '') problems.push(`${f}: no body text`);
  // Headings start at ##. Code blocks (``` or ~~~) are skipped, since `# ` is a comment in many languages.
  const prose = body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  if (/^# /m.test(prose)) problems.push(`${f}: a "# " heading; start headings at "##"`);
}

const orders = new Map();
for (const f of mdIn(join(base, 'projects'))) {
  const m = split(f).front.match(/^order:\s*(\d+)\s*$/m);
  if (!m) continue; // the schema reports a missing order
  if (orders.has(m[1])) problems.push(`${f}: order ${m[1]} is also used by ${orders.get(m[1])}`);
  else orders.set(m[1], f);
}

if (problems.length) {
  console.error('Content check failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`Content check passed (${files.length} files in ${base}).`);

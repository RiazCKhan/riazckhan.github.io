// Generates the zero-posts (no posts; resume without LinkedIn and email) and many-icons test content from the default test content (04),
// so the three sets can never drift apart. Output: tests/.generated/ (git-ignored).
import { cpSync, rmSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';

// Usage: node scripts/make-fixtures.mjs zero-posts|many-icons (one set per call, so parallel builds don't clash).
const set = process.argv[2];
const src = 'tests/fixtures/content/default';
const out = 'tests/.generated';
if (!['zero-posts', 'many-icons'].includes(set)) throw new Error('Pass zero-posts or many-icons');
rmSync(`${out}/${set}`, { recursive: true, force: true });
cpSync(src, `${out}/${set}`, { recursive: true });

// Zero posts: everything except the posts.
if (set === 'zero-posts') {
  rmSync(`${out}/zero-posts/posts`, { recursive: true, force: true });
  mkdirSync(`${out}/zero-posts/posts`);
  // ...and a resume without the optional LinkedIn and email links (07, D78).
  const resume = `${out}/zero-posts/resume.md`;
  writeFileSync(resume, readFileSync(resume, 'utf8').replace(/^(linkedin|email):.*\n/gm, ''));
}

// Many icons: the default content plus 12 projects, one with a long name.
if (set === 'many-icons') for (let i = 1; i <= 12; i++) {
  const name = i === 1 ? 'A project name long enough to need two lines and then some' : `Extra ${i}`;
  writeFileSync(
    `${out}/many-icons/projects/extra-${i}.md`,
    `---\nname: ${name}\norder: ${100 + i}\nsummary: Extra project for the many-icons build.\nicon: ../images/moss.svg\nlaunch: { kind: website, url: "https://extra-${i}.example.com/" }\ntools: [Astro]\n---\nExtra project ${i}.\n`,
  );
}
console.log(`Generated ${set} test content in ${out}/${set}/`);

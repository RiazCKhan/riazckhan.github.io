// Astro config. Decisions: D56 (addresses with trailing slashes), D69 (Astro + React islands), D70 (GitHub Pages).
import { defineConfig } from 'astro/config';
// React stays installed (D69) but its integration is off: the first release ships no React,
// and with it on, Astro would publish the unused React runtime. Re-enable when a part needs it.
// import react from '@astrojs/react';

// Each content set (real, test, zero-posts) gets its own content cache,
// so one build can never pick up another's entries.
const contentDir = process.env.CONTENT_DIR;
const cacheDir = contentDir
  ? `./node_modules/.astro-cache/${contentDir.replace(/[^a-z0-9-]/gi, '_')}`
  : './node_modules/.astro';

export default defineConfig({
  cacheDir,
  site: 'https://riazckhan.github.io',
  trailingSlash: 'always',
  integrations: [],
  // Code blocks use CSS variables, so their colours come from the tokens (05, D67).
  markdown: { shikiConfig: { theme: 'css-variables' } },
});

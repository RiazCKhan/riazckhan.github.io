# 06 · Tech stack

Status: Built · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Built in section 2

## Summary

Astro builds every page to plain HTML ahead of time (D69). GitHub Actions runs the Playwright checks and publishes the built site to GitHub Pages (D70). There is no server: everything the visitor gets is a file.

## Versions

| Tool | Version | Notes |
| --- | --- | --- |
| Node | 26 LTS (`.nvmrc`) | Astro 7 needs Node 22.23 or newer. Riaz's Mac keeps Node 22 as its default; this project uses 26 through nvm (`nvm use`). |
| Astro | 7.5 | Static output, `trailingSlash: 'always'` (D56), `site: https://riazckhan.github.io`. No `base`: this is a user site served at the root. |
| @astrojs/react, React | 7.1, 19.3 | Installed for islands (D69). See "React" below. |
| Playwright | 1.66 | Chromium and WebKit (D49). |

Packages beyond these need Riaz's go (D73).

## Folders

| Path | What it holds |
| --- | --- |
| `src/pages/` | One file per address (D56). `404.astro` is the Not found page (D64); GitHub Pages serves it for unknown addresses. |
| `src/layouts/Base.astro` | The page shell: meta tags (D26, D74), tokens. |
| `src/styles/tokens.css` | Every design token (`05`). |
| `src/content/` | Real content (placeholder until Riaz fills it, D66). |
| `src/content.config.ts` | The content format (below). |
| `public/` | Files served as-is, such as `resume.pdf`. |
| `tests/e2e/` | Playwright checks. |
| `scripts/` | The content check, the built-site check, the proof check, the test-content generator, and the favicon generator (`make-favicons.mjs`, run by hand when the favicon changes, `05`). |
| `tests/fixtures/content/default/` | Test content (`03`); its images are in `images/`, as in the real content. One post date is unquoted on purpose, so both date styles stay tested. |
| `tests/.generated/` | The zero-posts and many-icons content, generated from the default content before each test run by `scripts/make-fixtures.mjs` (git-ignored). |
| `archive/under-construction/` | The old teaser page (D72). Not built or published. |
| `archive/comp213-course/` | The old course pages (D80), unchanged. Not built or published. |
| `docs/` | Specs and process notes. Not built or published. |

## Content format

Each content file's name is its permanent ID (D60): `src/content/projects/moss-garden.md` has the ID `moss-garden` and the address `/projects/moss-garden/`. Renaming a file changes its address, so don't.

| Collection | Files | Fields (header) | Body |
| --- | --- | --- | --- |
| projects | `projects/<id>.md` | `name`, `order` (1 = first, D41), `summary`, `icon` (image path, e.g. `../images/<id>.png`), `launch: { kind: app-store \| website, url }` (D44), `tools` (list); optional `source` (URL), `screenshots` (list of `{ src, alt }`, `07`), `year` | The write-up |
| posts | `posts/<id>.md` | `title`, `date` (`YYYY-MM-DD`, with or without quotes; a plain date with no time zone) | The post text |
| about | `about.md` | `title: About` | The About text |
| resume | `resume.md` | `pdf`, `github`; optional `linkedin`, `email` (D40, D78) | The resume content |

Images live in `src/content/images/`. How Riaz adds content: `07`.

The build checks every file against this format and stops with an error if a required field is missing or wrong. A small script (`scripts/check-content.mjs`, run before every build) also stops it if a project, post, About or resume file has no body text, or two projects share the same `order`. After every build, `scripts/check-built.mjs` stops it if a page has more than one top-level heading (content headings start at `##`, `07`).

**Which content is built:** the `CONTENT_DIR` setting picks the folder. Unset, it's `src/content`. The test builds set it to a fixtures folder. Each content set keeps its own cache, so builds never mix.

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Local preview with live reload. |
| `npm run build` | Checks the content, builds the real site into `dist/`, then checks the built pages. |
| `npm run preview` | Serves the built `dist/` locally, as it will be published. |
| `npm run build:test` | Builds with the test content into `dist-test/`. |
| `npm run build:test-zero` | Generates and builds the zero-posts set into `dist-test-zero/`. |
| `npm run build:test-many` | Generates and builds the many-icons set into `dist-test-many/`. |
| `npm run check:content` | Runs the content script on its own (body text and `order` only; fields are checked by the build). |
| `npm run check:proofs` | Checks that every check listed in a spec has a row in a "proven to fail" table (P10). Runs in CI on every pull request. |
| `npm test` | Builds the three test sets and the real site fresh, serves them (ports 4401, 4402, 4403 and 4404 for the real build, never reusing a running server), and runs every Playwright check in Chromium and WebKit, including the launch smoke check on the real build (`08`). Both the builds and the browsers use the `America/Los_Angeles` time zone, so a date shown a day off is caught. |

## Publishing (D70)

- `.github/workflows/test.yml` runs the checks on every pull request and every push to `main`.
- `.github/workflows/deploy.yml` runs the checks, then builds and publishes `dist/` to GitHub Pages. If the checks fail, nothing is published. **Until go-live (section 8, D81) it runs only when started by hand** (GitHub → Actions → Deploy → Run workflow), so the old teaser page stays live. AC-08.9 fails if a push trigger is added early.
- `main` requires the Test check: a pull request can't merge until it passes (D83).
- Go-live steps and rollback (fix forward): `08`.
- The GitHub Pages source is set to "GitHub Actions" (done 2026-12-15). The old teaser stays live because it was the last thing published.

## Switching windows without a reload (D69)

A trial build compared approaches. **Astro's built-in client router (`<ClientRouter />`) is the choice:**

- Clicking an icon fetches the next page and swaps it in. The top bar and icons are kept with `transition:persist`, so it never reloads.
- Closing a window calls the router's `navigate('/', { state: { closed: true }, info: { closed: true } })`. Before the swap, a listener removes the About window from the incoming page when `info.closed` is set (a close), or when `history.state.closed` is set on a Back or Forward. A full reload ignores the closed mark, so `/` shows About again (D56).
- The router adds no history entry for the address it is already on, and drops the state it was given. So closing About at `/`, and opening About from the bare desktop, first add the entry themselves (`history.pushState` with the closed mark or none, in the router's state format), then call `navigate(…, { history: 'replace' })` to swap the page in. The router's private index isn't advanced, so its next entry reuses the same index; this only affects the back/forward direction it reports and its per-entry scroll memory, which nothing uses. This writes the router's private state format, so any Astro upgrade must pass AC-04.42, .43, .53 and .57 before it is merged.
- Tested in Chromium and WebKit: load `/` → open Resume → close → Back → Forward → reload → Back → close → open About. Every step showed the right window and address.
- Cost: about **7 KB** of JavaScript (compressed) for the router and the close script.
- The router saves scroll positions in the browser's session storage (per tab, wiped when it closes). Riaz allowed this one use (D11).

## React

**No React in the first release** (D69). The trial build shows the first release's interactive parts (opening, closing, Esc, focus, the closed state) need only the router plus a few lines of plain script, about 7 KB. Making the desktop a React island adds **69 KB** (measured: React's browser runtime, compressed), bringing a page to about 76 KB of the 80 KB budget (D71) with no visible difference, and leaving almost no room for anything else. React stays installed, ready for any later part that needs it. Its Astro integration is switched off in `astro.config.mjs` until then, so the unused React runtime isn't published.

## Checks in this section, and how each was proven to fail (P6)

| Check | Broken by | Result |
| --- | --- | --- |
| AC-05.9 no font requests | Adding a web font to the layout | Failed, as it should |
| AC-05.13 `--color-bg` token | Changing `--color-bg` to `#000000` | Failed |
| AC-01.21 `width=device-width` | Removing it from the viewport tag | Failed |
| AC-01.22 `viewport-fit=cover` | Removing it | Failed |
| AC-01.24 zoom not blocked | Adding `maximum-scale=1` | Failed |
| AC-03.43 PDF served | Renaming `resume.pdf` | Failed |

A check that the zero-posts build is served was dropped: breaking it went unnoticed, because an older build was still served. AC-03.6 (no Blog icon with zero posts, section 3) covers that build properly.

## Related

- `decisions.md`: D11, D26, D40, D41, D44, D49, D56, D60, D64, D66, D69–D74, D78.
- `05-design-system.md`: tokens.
- `03-app-model.md`: test content.

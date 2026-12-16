# Roadmap

The order of work and where each piece stands. Rows are worked top to bottom. Riaz can reorder, add or remove rows.

_Updated 2026-12-16_

## How each section is worked (D73)

1. Write the section's spec file, on the section's branch.
2. Build it, committing in sensible chunks.
3. A fresh reviewer agent verifies it; every issue is fixed.
4. Push, open a pull request, merge.
5. Before the next section: a council (three fresh agents) checks for drift; fixes are committed, pushed and merged.

## Sections (first release)

| # | Section | Branch | Spec | Description | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Docs reset | `chore/docs-reset` | Updates to `decisions.md`, `00`, `01`, `03` (no new spec) | Switch the docs to the desktop style (D51); retire the drawn-device specs | Done |
| 2 | Setup | `chore/astro-setup` | `06-tech-stack.md`, `05-design-system.md` | Astro (React installed); a trial build to pick the router (D69); content format and test content (incl. the zero-posts build); Playwright against the Astro build, in CI too; publish workflow (started by hand until Launch, D70) and the GitHub Pages source setting; colour and type tokens; archive the old teaser page; remove the prototype and `_config.yml` | Done |
| 3 | Desktop view | `feat/desktop-view` | `04-app-behaviour.md` | Top bar, icons, windows and their contents (the `03` checks), addresses, Back, Esc, keyboard, Not found window; the speed-budget check (D71); a many-icons test build | Done |
| 4 | Phone view | `feat/phone-view` | `01` (phone view), `04` | Icon grid, windows filling the space below the top bar, view switching (`data-view`), icons out of reach behind a phone window (D77), the `03` checks at S2, the `04` behaviour checks at S2, phone sizes in the "all sizes" checks | Done |
| 5 | Content | `feat/content` | `07-content.md` | Placeholder text (lorem ipsum) for About, Resume, Blog and projects, and how Riaz adds real content; CI builds the real content; README rewrite | **In progress** |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, icons, motion, contrast and focus checks | Not started |
| 7 | Launch | `chore/launch` | `08-launch.md` | Switch publishing to every push to `main` (D70), go live on GitHub Pages, final checks | Not started |

## Notes for upcoming specs (from the councils; updated 2026-12-16)

- `07` (section 5, Content): the real `src/content` has no projects or posts yet, so the real site has no Blog icon. Add the D66 placeholders: 3 projects (2 websites, 1 App Store, `example.com` / `apps.apple.com` launch addresses) with dummy icons in a folder beside them (as the test content does), 2 posts on different dates, and a few paragraphs of lorem for About and the resume (keep `public/resume.pdf`). Say how Riaz adds a project or post: the ID is the file name, `order`, where images go. Content headings start at `##` (the window title is the page's only `h1`); `check-content` rejects `# `. Images: 2x densities for icons and screenshots, and an alt-text field for screenshots. CI must also build the real content (`npm run build` in `test.yml`), so a broken content file fails before merging. The README rewrite can move here from Launch.
- `05` (section 6, Polish): the wallpaper pattern; AC-05.1–.8 and .12; the code highlighter's theme (Astro's default `github-dark` background is off the palette, D67); move hard-coded look values (window shadow, 6px radii, `theme-color`) into tokens; a favicon (every visit currently asks for `/favicon.ico` and gets a 404).
- `08` (Launch): the publish workflow has never run, so the first run is the go-live; if it publishes something broken, the fix is a revert and a new publish (the teaser is archived). Manual checks after that first publish, since GitHub Pages differs from the local preview: `/resume` without a slash, letter case, the 404 page at deep paths. A short check of the real build (every page opens its window, the speed budget holds, links and images resolve). Once publishing runs on every push to `main`, the test suite must run once per push, not twice (`deploy.yml` calls `test.yml`, which also runs on push). A description per page.
- Checks that test more than one thing (P2): split AC-01.39, .42 and AC-04.50, .52, .53, .56 the next time `01` or `04` is edited.
- Every test records how it was broken to prove it can fail (P6).

## Done

| Item | Notes |
| --- | --- |
| 00 Glossary, 01 Viewports, 03 App model | First drafts for the drawn-device design; rewritten in section 1 |
| Prototype | Found the 60% window width (D50, carried into D54). Its folder is removed in section 2 |

## Retired

Kept in `docs/spec/retired/` for history. Not built.

- `02-3d-devices.md`: rotating the drawn device.
- `prototype.md`: the prototype brief.

## After the first release

- Real content (Riaz).
- Dragging, resizing and maximising windows.
- Checking the site inside LinkedIn and Instagram before sharing it there.
- Android-specific styling.

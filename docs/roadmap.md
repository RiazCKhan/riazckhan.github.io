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
| 5 | Content | `feat/content` | `07-content.md` | Placeholder text (lorem ipsum) for About, Resume, Blog and projects, and how Riaz adds real content; CI builds the real content; README rewrite | Done |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, favicon, code-block colours, look values into tokens, switching off the router's page cross-fade, contrast, focus and motion checks | **Next** |
| 7 | Launch | `chore/launch` | `08-launch.md` | Switch publishing to every push to `main` (D70), go live on GitHub Pages, final checks | Not started |

## Notes for upcoming specs (from the councils; updated 2026-12-16)

- `07` (section 5, Content): done; see `07-content.md`.
- `05` (section 6, Polish), from the fifth council:
  - **Switch off the router's page cross-fade.** Every move between windows also runs the browser's 250ms view-transition fade of the whole page, on top of the window's 150ms animation, so closing fades too. Turn off the root animation and check that no animation but the window's runs (AC-05.7 as written would pass anyway).
  - The wallpaper pattern, inlined in the CSS (no extra request); a check that it is there and that icon labels on it keep 4.5:1 contrast.
  - AC-05.1–.8 and .12.
  - Code-block colours: Astro's `css-variables` theme (no new package) so code uses the tokens; checks on the newest test post that code text keeps 4.5:1 contrast. The real content has no code yet, so this is cheap insurance.
  - Look values into tokens: the window shadow (`Window.astro`), 6px radii (`Window.astro`, `base.css` twice) and the button's 8px radius (`base.css`). `theme-color` stays the one exception (`05`); add a check that it equals `--color-bg`.
  - A favicon (every visit asks for `/favicon.ico`).
- `08` (section 7, Launch):
  - Publishing runs on every push to `main`; remove the `push` trigger from `test.yml`, since `deploy.yml` already runs it (otherwise the suite runs twice). Update `deploy.yml`'s comment and the README.
  - Go-live is merging the launch branch: that push is the first publish and replaces the old teaser. Before merging, a full manual pass on `npm run preview`.
  - The publish workflow has never run, so the first run is the go-live. If it publishes something broken, fix forward on a `bug/` branch: a revert can't bring the teaser back (it is archived, not published), and an old publish can't be re-run after a day (its artifact expires).
  - Manual checks right after the first publish, since GitHub Pages differs from the local preview: `/resume` without a slash, letter case, the 404 page at deep paths, and MC-07.1.
  - A short check of the real build (every page opens its window, the speed budget holds, links and images resolve).
- Checks that test more than one thing (P2): split AC-01.39, .42 and AC-04.50, .52, .53, .56 the next time those checks change.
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
- A description per page (one site-wide description until then).

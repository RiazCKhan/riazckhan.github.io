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
| 4 | Phone view | `feat/phone-view` | `01` (phone view), `04` | Icon grid, windows filling the space below the top bar, view switching (`data-view`), icons out of reach behind a phone window (D77), the `03` checks at S2, the `04` behaviour checks at S2, phone sizes in the "all sizes" checks | **In progress** |
| 5 | Content | `feat/content` | `07-content.md` | Placeholder text (lorem ipsum) for About, Resume, Blog and projects, and how Riaz adds real content | Not started |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, icons, motion, contrast and focus checks, speed budget | Not started |
| 7 | Launch | `chore/launch` | `08-launch.md` | Switch publishing to every push to `main` (D70), go live on GitHub Pages, final checks, README rewrite | Not started |

## Notes for upcoming specs (from the council, 2026-12-15)

- `04` (section 3): checks for addresses and Back (D56), Esc and close (D21), coming back from a live project (D61, by mocking the outside page), Not found (D64), every window title (D75), the reverse view change (D62), clicking every icon with a window open at S12 and S14 (D54), a many-icons test build for wrapping and scrolling (D59), keyboard (D76), and touch at S6/S7. Note: loading `/resume/` directly and pressing Back leaves the site; that's normal browser behaviour.
- `05` and `06`: the speed budget check (D71) is built in section 3, when JavaScript arrives; contrast (D67) and motion checks in section 6, though section 3's windows must already use the tokens.
- From the second council (2026-12-15), for `04`: icons are links, so Space needs its own handler (D76); where focus goes on close when no icon opened the window (a post, Not found, after Back); `data-testid`s for the title bar, the Not found link and the top-bar name; the window is a non-modal dialog with no focus trap; clicking the icon of the window already open; the page `<title>` per window; the top-bar name is plain text, not a link; after closing Not found, Back returns to an address that answers 404 (test in both browsers); test helpers for touch sizes (`hasTouch`, `isMobile` need a new browser context) and a marker that proves "without reloading"; the window animation must really run (not only its computed duration; AC-05.7, section 6); a many-icons build with a long label (for D59, D54 and AC-05.12), built from the default content plus extra projects.
- For `08` (Launch): manual checks after the first real deploy, since GitHub Pages differs from the local preview (`/resume` without a slash, letter case, the 404 page at deep paths).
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

# Roadmap

The order of work and where each piece stands. Rows are worked top to bottom. Riaz can reorder, add or remove rows.

_Updated 2026-12-15_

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
| 2 | Setup | `chore/astro-setup` | `06-tech-stack.md`, `05-design-system.md` | Astro + React islands; a short test build to pick the router (D69); content format and test content (incl. the zero-posts build); Playwright against the Astro build, in CI too; publish workflow (started by hand until Launch, D70) and the GitHub Pages source setting; colour and type tokens; archive the old teaser page; remove the prototype and `_config.yml` | In progress |
| 3 | Desktop view | `feat/desktop-view` | `04-app-behaviour.md` | Top bar, icons, windows, addresses, Back, Esc, keyboard | Not started |
| 4 | Phone view | `feat/phone-view` | `01` (phone view), `04` | Icon grid, full-screen windows, view switching | Not started |
| 5 | Content | `feat/content` | `07-content.md` | Placeholder text (lorem ipsum) for About, Resume, Blog and projects, and how Riaz adds real content | Not started |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, icons, motion, contrast and focus checks, speed budget | Not started |
| 7 | Launch | `chore/launch` | `08-launch.md` | Switch publishing to every push to `main` (D70), go live on GitHub Pages, final checks, README rewrite | Not started |

## Notes for upcoming specs (from the council, 2026-12-15)

- `04` (section 3): checks for addresses and Back (D56), Esc and close (D21), coming back from a live project (D61, by mocking the outside page), Not found (D64), every window title (D75), the reverse view change (D62), clicking every icon with a window open at S12 and S14 (D54), a many-icons test build for wrapping and scrolling (D59), keyboard (D76), and touch at S6/S7. Note: loading `/resume/` directly and pressing Back leaves the site; that's normal browser behaviour.
- `05` and `06` (sections 2 and 6): checks for the 150ms animation, contrast (D67), and the speed budget (D71).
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

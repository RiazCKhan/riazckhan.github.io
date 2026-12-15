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
| 1 | Docs reset | `chore/docs-reset` | `decisions.md`, `00`, `01`, `03` | Switch the docs to the desktop style (D51); retire the drawn-device specs | Done |
| 2 | Setup | `chore/astro-setup` | `06-tech-stack.md`, `05-design-system.md` | Astro + React islands, publish workflow, Playwright, colour and type tokens; archive the old teaser page; remove the prototype and `_config.yml` | Not started |
| 3 | Desktop view | `feat/desktop-view` | `04-app-behaviour.md` | Top bar, icons, windows, addresses, Back, Esc, keyboard | Not started |
| 4 | Phone view | `feat/phone-view` | `01` (phone view), `04` | Icon grid, full-screen windows, view switching | Not started |
| 5 | Content | `feat/content` | `07-content.md` | Content files for About, Resume, Blog and projects, with placeholder text and test content | Not started |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, icons, motion, contrast and focus checks, speed budget | Not started |
| 7 | Launch | `chore/launch` | `08-launch.md` | Live on GitHub Pages, final checks, README rewrite | Not started |

## Done

| Milestone | Notes |
| --- | --- |
| 00 Glossary, 01 Viewports, 03 App model | First drafts for the drawn-device design; rewritten in section 1 |
| Prototype | Found the 60% window width (D50, carried into D54). Removed in section 2 |

## Retired

Kept in `docs/spec/retired/` for history. Not built.

- `02-3d-devices.md`: rotating the drawn device.
- `prototype.md`: the prototype brief.

## After the first release

- Real content (Riaz).
- Dragging, resizing and maximising windows.
- Checking the site inside LinkedIn and Instagram before sharing it there.
- Android-specific styling.

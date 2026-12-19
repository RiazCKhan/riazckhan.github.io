# Roadmap

The order of work and where each piece stands. Rows are worked top to bottom. Riaz can reorder, add or remove rows.

_Updated 2026-12-18_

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
| 2 | Setup | `chore/astro-setup` | `06-tech-stack.md`, `05-design-system.md` | Astro (React installed); a trial build to pick the router (D69); content format and test content (incl. the zero-posts build); Playwright against the Astro build, in CI too; publish workflow (started by hand until go-live, D70) and the GitHub Pages source setting; colour and type tokens; archive the old teaser page; remove the prototype and `_config.yml` | Done |
| 3 | Desktop view | `feat/desktop-view` | `04-app-behaviour.md` | Top bar, icons, windows and their contents (the `03` checks), addresses, Back, Esc, keyboard, Not found window; the speed-budget check (D71); a many-icons test build | Done |
| 4 | Phone view | `feat/phone-view` | `01` (phone view), `04` | Icon grid, windows filling the space below the top bar, view switching (`data-view`), icons out of reach behind a phone window (D77), the `03` checks at S2, the `04` behaviour checks at S2, phone sizes in the "all sizes" checks | Done |
| 5 | Content | `feat/content` | `07-content.md` | Placeholder text (lorem ipsum) for About, Resume, Blog and projects, and how Riaz adds real content; CI builds the real content; README rewrite | Done |
| 6 | Polish | `feat/polish` | `05-design-system.md` | Wallpaper, favicon, code-block colours, look values into tokens, switching off the router's page cross-fade, contrast, focus and motion checks | Done |
| 7 | Launch prep | `chore/launch` | `08-launch.md` | Smoke check of the real build, publishing kept manual until go-live, `main` requires the Test check (D83), the go-live and after-go-live checklists | Done |
| 8 | Go-live | `chore/go-live` | `08-launch.md` (section 8) | When Riaz says the real content is in (D81): publishing on every push to `main`, the checks before and after go-live (incl. the Simulator pass, D82) | **Waiting for Riaz's real content** |

## Notes for upcoming specs (from the councils; updated 2026-12-18)

- `07` (section 5, Content): done; see `07-content.md`.
- `05` (section 6, Polish): done; see `05-design-system.md`.
- `08` (sections 7 and 8, Launch): done for section 7; section 8's steps and checks are in `08-launch.md`.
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

- Dragging, resizing and maximising windows.
- Checking the site inside LinkedIn and Instagram before sharing it there.
- Android-specific styling.
- A description per page (one site-wide description until then).

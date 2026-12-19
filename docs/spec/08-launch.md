# 08 · Launch

Status: Section 7 (launch prep) built; section 8 (go-live) waits for Riaz's real content (D81) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

Getting the site live on GitHub Pages, and only there (D63). It happens in two steps. **Launch prep (section 7)** adds a smoke check of the real build and the checklists. **Go-live (section 8)** switches publishing on for every push to `main`, which replaces the teaser page. It happens only when Riaz says the real content is in (D81).

## Section 7 · Launch prep

- **Smoke check of the real build.** The other checks run on the test builds. This one runs on the real build (`dist/`, the real content), served by `astro preview` on port 4404. It checks that every page opens its window, every internal link and image answers, the speed budget holds (D71), and no page asks another site for anything (D63). The page list comes from the build itself, so the check follows the content as Riaz changes it. It runs with the other checks on every pull request and before every publish, since `deploy.yml` runs `test.yml` first (D70).
- **Publishing stays manual until go-live** (D70, D81). AC-08.7 fails if a push trigger appears early.
- **`main` requires the Test check** before a pull request can merge (D83).

## Section 8 · Go-live (when Riaz says the content is ready)

1. Riaz adds the real content (`07`) and replaces `public/resume.pdf`.
2. The checks before go-live (below) pass.
3. On a `chore/go-live` branch:
   - `deploy.yml`: add `push: branches: [main]` and keep `workflow_dispatch` for re-runs. Update its comment.
   - `test.yml`: remove the `push` trigger, since `deploy.yml` already runs it; otherwise the suite runs twice. Keep `pull_request` and `workflow_call`. Update its comment.
   - Retire AC-08.7 and build AC-08.8–.11. Update `06` (Publishing), the README (Publishing, "not live yet") and the roadmap.
4. Merging that branch is the go-live. Its push to `main` is the first publish (D81).
5. Run the checks after go-live.

**Rollback is fix forward.** If a publish is broken, fix it on a `bug/` branch and merge, which publishes again. A revert can't bring the teaser back: it is archived, not published (D72). An old publish can't be re-run either, because its uploaded build expires after a day.

## Acceptance checks

Real build on port 4404 unless named. Pages are loaded directly. A page's HTML is the same whether loaded or swapped in by the router, and the router is covered by `03` and `04` on the test builds (an exception to P8). AC-08.2–.5 run once for every page in the real build.

**Section 7**
- [x] AC-08.1 · read the real build's pages · the list includes `/` (so the per-page checks are not empty).
- [x] AC-08.2 · load each page · it answers 200, `window` is visible and `window-title` has text.
- [x] AC-08.3 · load each page · every same-site link address and every image file (`src` and each `srcset` candidate) answers 200.
- [x] AC-08.4 · load each page · the JavaScript it loads, gzip-compressed, is at most 80 KB (D71).
- [x] AC-08.5 · load each page · it makes no request to another site.
- [x] AC-08.6 · `deploy.yml`, real lines only · its `test` job uses `test.yml`; its `build` job `needs: test`, runs `npm run build` and uploads `dist`.
- [x] AC-08.7 · `deploy.yml`, real lines only · its only trigger is `workflow_dispatch` (retired at go-live).

**Section 8** (built at go-live)
- [ ] AC-08.8 · `deploy.yml`, real lines only · it triggers on push to `main` and on `workflow_dispatch`.
- [ ] AC-08.9 · `test.yml`, real lines only · it has no `push` trigger (only `pull_request` and `workflow_call`).
- [ ] AC-08.10 · every page of the real build · no "lorem ipsum" (any letter case) and no `example.com` address.
- [ ] AC-08.11 · `public/resume.pdf` · it is not the placeholder PDF (its SHA-256 differs from the placeholder's).

## How each check was proven to fail (P6)

Each change was made alone, the matching check run in Chromium and WebKit, then the change undone. Every one failed as it should.

| Check | Broken by |
| --- | --- |
| AC-08.1 | Reading the page list from a folder that doesn't exist |
| AC-08.2 | An empty window title |
| AC-08.3 | A link to `/nope/` in the real About text; an image at `/missing.png` in the real About text |
| AC-08.4 | A 200 KB inline script in the page shell |
| AC-08.5 | A stylesheet from another site in the page shell |
| AC-08.6 | Removing `needs: test`; uploading `dist-test` instead of `dist` |
| AC-08.7 | Adding a push trigger to `deploy.yml` |

Section 8's checks get their proof rows when they are built (`scripts/check-proofs.mjs` lists them as planned until then).

## Manual checks

**Before go-live**
- [ ] MC-08.1 · Riaz reads the real resume and the PDF (MC-03.1).
- [ ] MC-08.2 · Claude drives Riaz's iOS Simulator against `npm run preview`: MC-01.1–.5, plus Back after opening and closing windows (D82).
- [ ] MC-08.3 · On a Mac, `npm run preview`: every app opens, Back and Esc work, and the keyboard-only pass (MC-04.1).

**After go-live** (in a real browser, about 10 minutes after the publish finishes: GitHub Pages caches pages for 10 minutes)
- [ ] MC-08.4 · `/resume` (no slash) opens the Resume window.
- [ ] MC-08.5 · `/Resume/` (wrong letter case) shows the Not found window (D64).
- [ ] MC-08.6 · A deep unknown address (`/a/b/c/`) shows the Not found window, styled.
- [ ] MC-08.7 · Riaz reads the live About, Resume, posts and projects (MC-07.1).
- [ ] MC-08.8 · Claude repeats a short Simulator pass on the live site (D82).
- [ ] MC-08.9 · Riaz on a real iPhone: VoiceOver (MC-04.2), how scrolling and tapping feel, and an App Store launch button opening the App Store app (MC-03.2).

## Related

- `decisions.md`: D63, D64, D70–D72, D80–D83.
- `06-tech-stack.md`: workflows and commands.
- `07-content.md`: how Riaz adds the real content.

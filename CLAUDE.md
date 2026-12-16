# Portfolio — instructions for AI agents

This repo is Riaz's portfolio site (GitHub Pages: riazckhan.github.io): a desktop-style site in the spirit of posthog.com, built with Astro (React islands available, none in the first release).

## Read first, every session
1. `docs/roadmap.md` — sections, their order, and what's next.
2. `docs/spec/decisions.md` — the source of truth for every decision.
3. `docs/process/patterns.md` — rules learned on this project. Follow them.
4. `docs/spec/00-glossary.md` — use these terms exactly.

## Working rules
- **Build flow (D73):** one branch per section (`feat/…`, `bug/…`, `chore/…`, `test/…`), commits in sensible chunks, a fresh reviewer agent after each section, fix everything, push, open a PR and merge it. Before the next section, a council of three agents checks for drift; fix, commit, push, merge.
- **Commits:** Riaz gave a standing go for commits, pushes, PRs and merges inside the build flow (D31). Anything outside it needs Riaz's go.
- **Packages:** setup packages (Astro, its React integration, React, Playwright) are approved. Ask before adding any other package.
- **Flag conflicts and risks** instead of quietly working around them. If a spec file disagrees with `decisions.md`, say so.
- **Never guess a real decision.** Items marked "To decide (O#)" stay open until Riaz decides. Stop and ask instead of guessing.
- **Publish only to GitHub Pages.** Nothing goes to social media or other outside services.
- Riaz is an experienced engineer (works with React daily) and is new to this spec process. Keep chat short: answer first, detail on request, no decision IDs in chat unless asked. Present decisions as background → problem → options → recommendation, one question at a time.

## Learning loop
- When something causes friction (confusion, rework, a conflict, a wrong guess), add an entry to `docs/process/friction-log.md`.
- At the end of each section, review the log. Anything that happened twice becomes a pattern in `patterns.md`.

## Specs
Specs live in `docs/spec/`. Their order is in `docs/roadmap.md`. Retired specs are in `docs/spec/retired/` and are not built.

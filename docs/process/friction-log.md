# Friction log

Short notes on anything that slowed us down: confusion, rework, conflicts, wrong guesses. Humans and agents both add entries.

**How to use it**

- Add an entry whenever something causes friction. Keep it to 4 lines.
- At the end of each section, review the log (5 minutes):
  - Has anything happened **twice**? Promote it to `patterns.md` and mark the entries "→ P#".
  - Anything no longer relevant? Mark it "Closed".

**Entry format**

```
### YYYY-MM-DD · short title
- What happened:
- Why:
- What we changed:
- Status: Open | → P# | Closed
```

---

### 2026-12-04 · Handoff text drifted from the spec files
- What happened: decisions made in one chat were pasted into a new chat as a handoff. The spec files on disk didn't match it, and a glossary listed as "to write" was assumed to exist.
- Why: decisions lived in chat text, not in the repo.
- What we changed: created `docs/spec/decisions.md` as the one source of truth.
- Status: → P3 (added: update `decisions.md` first)

### 2026-12-04 · One idea, two names
- What happened: "webview" and "full-screen mode" named the same thing; "spin" meant both one axis and any rotation; "lock button" vs "lock toggle"; "unlocked" vs "rotation mode".
- Why: new words were used in specs before being added to the glossary.
- What we changed: renamed everywhere; the glossary now comes first.
- Status: → P1

### 2026-12-04 · Acceptance checks bundled several results
- What happened: the council (twice: in the earlier chat and today) found checks like "no frame, no switcher, fills the screen, respects safe areas" in one line, with no size or selector.
- Why: checks were written as descriptions, not tests.
- What we changed: one result per check, with size, input and `data-testid`.
- Status: → P2

### 2026-12-04 · Rules split across files disagreed
- What happened: the framed-mode cutoff was in the handoff but "defined during build" in `01`, width-only in `02`, and missing from the glossary.
- Why: each file restated the rule in its own words.
- What we changed: rules live once (decisions log + glossary); spec files refer to the ID (e.g. "D3").
- Status: → P3 (same root cause as "One idea, two names")

### 2026-12-04 · Decisions asked without context
- What happened: decisions were listed as short questions, which felt disjointed and hard to answer; some needed re-explaining.
- Why: background and the problem behind each decision were left out.
- What we changed: each decision is presented with background → the problem → options → a recommendation, one at a time.
- Status: → P4

### 2026-12-04 · Two questions in one message
- What happened: a follow-up question was tucked into a message about something else and got missed; we had to restart a decision.
- Why: more than one open question per message.
- What we changed: ask one question at a time, clearly marked.
- Status: → P4

### 2026-12-04 · Assumptions narrowed the options too early
- What happened: small desktop windows were given only two options; Riaz spotted missing options. A bigger idea (apps opening in a window) then solved several edge cases at once.
- Why: options were drawn from the existing rule instead of the goal behind it.
- What we changed: before offering options, list the considerations first, then options.
- Status: → P5

### 2026-12-04 · Web fetcher showed a stale copy of the live site
- What happened: after a push, the web-fetch tool showed the old COMP213 page, which looked like GitHub Pages wasn't publishing. The real site was fine.
- Why: the fetch tool caches pages for about 15 minutes.
- What we changed: check the live site in a real browser (the built-in browser), not the web-fetch tool.
- Status: Open (first time)

### 2026-12-04 · A decision was misunderstood (D6)
- What happened: "switching device while it's turned" was read as being about the visitor's real device and about visits, not the drawn device during one visit. It took two re-explanations, and D3 had to be restarted earlier for a similar reason.
- Why: the question used words ("device", "state") without a concrete step-by-step example.
- What we changed: walk through a numbered example ("1. you open the site, 2. you click…") and say which "device" is meant.
- Status: → P4

### 2026-12-06 · Glossary cluttered with decision IDs
- What happened: new glossary terms were proposed with "(D28)" and "(O11)" tags; Riaz found these, and the existing "See D1" tags, to be visual noise.
- Why: the glossary was mixing rules (with their IDs) into word meanings.
- What we changed: D34 in `decisions.md`: the glossary holds meanings only; all IDs and restated rules removed.
- Status: → P1 (added: meanings only)

### 2026-12-06 · Two files used the same P labels
- What happened: `decisions.md` (P1–P6) and `patterns.md` (P1–P4) both used P labels for different rules, so "P3" or "→ P4" could mean either file.
- Why: each file numbered its own rules without checking the other.
- What we changed: the decisions log's process rules became D29–D34; P labels now belong to `patterns.md` only.
- Status: → P1 (same root cause as "One idea, two names")

### 2026-12-06 · Riaz's ideas fell outside the offered options
- What happened: twice in spec 03 the best answer wasn't among the options. Riaz proposed section buttons on the dock (leading to "one screen, folder for posts"), and launching live projects (the question had been only "what info does a project show").
- Why: options answered the question as framed, instead of first asking what the visitor is trying to do.
- What we changed: P5. List what matters first, and include an option that questions the frame.
- Status: → P5

### 2026-12-06 · Two questions in a row used the same A/B/C letters
- What happened: Riaz answered "B" and pasted option B from the previous question. Both B's happened to agree, but it could have recorded the wrong decision.
- Why: every question reused the letters A, B, C.
- What we changed: when a reply could match an earlier question, confirm which question it answers before recording.
- Status: Open (first time)

### 2026-12-06 · Council found rules restated or invented in a spec
- What happened: spec 03 restated D36–D41 in its own words, and added small rules no decision covered (project name is its icon label; missing optional parts leave no empty heading). The council also found D20/D22 pick app window vs app page by device, while `01` picks it by mode.
- Why: rules were written into the spec while drafting, not into `decisions.md` first.
- What we changed: pending Riaz's review of the council findings.
- Status: → P3 (repeat of "Rules split across files disagreed")

### 2026-12-06 · A narrow search missed leftovers
- What happened: after rewording D20/D22 by mode, Riaz was told no device-based wording was left. The fresh check then found it in D23, O1 and `01`.
- Why: the search looked for one exact phrasing ("on desktop … app window") instead of the idea.
- What we changed: after a rename or reword, search for every way the old idea could be phrased, and let a fresh agent confirm before saying "none left".
- Status: → P9

### 2026-12-08 · A delight feature was scoped into the first release
- What happened: three specs were written with device rotation (spin, tilt, lock toggle, matrix rain) in the first release. Planning the prototype showed it added a lot of complexity and pulled away from the main goal of getting something online.
- Why: features were specified before asking which ones the first release actually needs; nothing had been tried on a real screen yet.
- What we changed: rotation became an add-on (D45), with build rules to keep it easy to add later (D46), and two checks in `01` proving the first release is flat. A prototype comes before more specs.
- Status: → P7

### 2026-12-08 · A second feature was scoped into the first release, then rescoped
- What happened: the drawn iPad, the device switcher and a separate iPad layout for real tablets were all specified for the first release. Planning showed they added moving parts without being needed to get online, so the drawn iPad and switcher became an add-on (D47) and tablets now share one full-screen layout (D2 reworded).
- Why: same as the rotation entry above: features were specified before asking which ones the first release actually needs.
- What we changed: the iPad content is kept and marked add-on; a check in `01` proves the first release has no switcher; the roadmap now lists add-ons.
- Status: → P7

### 2026-12-08 · Tests were trusted without proving they could fail
- What happened: the prototype's laptop tests were reported as passing before anyone checked they could fail. Riaz asked whether they were "useless"; a check found one that would quietly skip instead of failing.
- Why: tests were written and run against working code only.
- What we changed: broke the prototype 19 ways, one at a time; every break was caught. Riaz made it a rule.
- Status: → P6

### 2026-12-15 · The spec process was too slow for the goal
- What happened: after three specs and a prototype, nothing real was online. Riaz said the pace was "defeating the purpose" of building a portfolio, then switched the design to the posthog.com desktop style, which retired most of the drawn-device work.
- Why: every open item was asked one at a time, and features were specified in depth before a reference design was agreed. This is the third time scope was set before asking what the first release needs (see the two 2026-12-08 entries).
- What we changed: the MVP was defined first; Claude proposed defaults for every open item in one table for Riaz to approve at once; the work is split into sections with a standing go to commit, push and merge (D73).
- Status: → P7

### 2026-12-15 · A test build was trusted without checking every rule
- What happened: the router test build checked addresses, Back and reload, and the router was chosen. The section reviewer then found the router writes to session storage, which breaks the "nothing stored" rule (D11).
- Why: the test build checked only the behaviour being compared, not every decision the choice touches.
- What we changed: opened O26 for Riaz; when testing a tool or library, check it against every decision it touches (storage, size, accessibility), not just the feature.
- Status: → P13

### 2026-12-15 · A spec value changed but the code didn't
- What happened: the council changed the title bar height to 44px in `05`, but `tokens.css` kept 40px. The 44px close button stuck out of the bar, and no check noticed, because AC-05.11 measures the button, not the bar.
- Why: spec-only fixes were merged without searching the code for the same value.
- What we changed: fixed the token; when a council or review changes a value in a spec, search `src/` for it in the same commit.
- Status: → P9

### 2026-12-16 · A keyboard check would have passed without testing anything
- What happened: the phone check "Tab never reaches an icon behind the window" passed in WebKit, but only because WebKit's phone emulation never moves Tab to links at all. A second check (Tab back to an icon after closing) failed in WebKit for the same reason.
- Why: the check assumed every browser moves Tab the same way.
- What we changed: the phone checks focus each icon by script instead, which works the same in both browsers; P6 proofs run in both browsers for these checks.
- Status: → P6 (added: prove in every browser)

### 2026-12-16 · A Back bug the desktop checks missed
- What happened: closing About at `/` added no history entry, because the router ignores a move to the address it is already on. Back from the next window then showed About instead of the bare desktop (D56). The phone checks found it because they always close About first; every desktop Back check started from a different window.
- Why: the desktop Back checks never closed the window shown at `/`.
- What we changed: closing at `/` adds the entry the same way About from the bare desktop does; AC-04.57 covers it at S9 and AC-04.53 at S2.
- Status: → P8

### 2026-12-16 · Router-swapped elements skip CSS transitions
- What happened: the icons were meant to hide 150ms after a phone window opens, using a delayed `visibility` transition. It worked on a direct load, but after an icon tap the router re-inserted the persisted icons and the transition never ran, so they vanished at once. The reviewer found it with a frame-by-frame probe; no check covered the router path.
- Why: transitions need a "before" style, which a re-inserted element doesn't have. Checks only loaded the page directly.
- What we changed: an animation instead of a transition (animations run on inserted elements), and AC-01.42 checks the icons at the moment a router-opened window arrives. If direction-based animations are added later, note the router's index can repeat after a same-address entry (`06`).
- Status: → P8

### 2026-12-16 · A decision's wording fell behind an agreed change
- What happened: the council found D76 still said focus returns to "the icon that opened it", while `04`, its checks and the code send it to the icon of the window's app. The change was agreed with the second council's recommendations but only written into `04`.
- Why: approved recommendations were applied to the spec file, not back to `decisions.md`.
- What we changed: D76 reworded and logged under "Changes". When an approved recommendation changes a rule, update `decisions.md` first (P3).
- Status: → P3 (added: update `decisions.md` first)

### 2026-12-16 · Some checks had no recorded proof
- What happened: the fourth council found 19 checks from sections 3 and 4 with no row in a P6 table. Proving them now, one (AC-01.3, the view stays `phone` after turning a phone) passed while broken: it read the view before the page had reacted to the resize, and a waiting check is satisfied by the old value when the expected value doesn't change.
- Why: proofs were run per change, not checked off against the full list of checks.
- What we changed: proved all 19; the resize helper now waits for the new size and two frames; the reviewer checks every new AC has a P6 row before merging.
- Status: → P10

### 2026-12-16 · A text-pattern check missed most of what it guarded
- What happened: the content check rejected `# ` headings with a pattern on the Markdown text. The reviewer found five other ways Markdown makes a top-level heading that it let through (an `===` underline, indents, tabs, quotes), and code-block cases it wrongly rejected. The same review found `06` still listing the old checks, a miss of P9.
- Why: the check imitated the Markdown parser instead of checking its result.
- What we changed: the rule now runs on the built pages (count of `<h1>`), which sees exactly what Markdown produced. When a check guards a tool's output, check the output, not a copy of the tool's rules.
- Status: → P11

### 2026-12-16 · A workflow check matched a comment
- What happened: AC-07.8 (CI builds the real content) first searched the workflow file's text, so a commented-out step still passed it; its fix then also matched `npm run build:test`. Both were found by P6 proofs and the reviewer.
- Why: a text search over the source stood in for "a real step runs this command".
- What we changed: the check matches only real step lines running exactly `npm run build`.
- Status: → P11 (second time: see "A text-pattern check missed most of what it guarded")

### 2026-12-16 · Proof rows were still missing after the last audit
- What happened: the fifth council found 22 more checks from sections 2–4 with no P6 row, after the fourth council had found 19. Earlier audits had matched checks to rows by eye, and loop-built test titles hid some IDs.
- Why: no step lists every check and its proof before merging.
- What we changed: proved all 22; P10 makes the full list a merge step.
- Status: → P10 (second time: see "Some checks had no recorded proof")

### 2026-12-16 · The wallpaper passed its checks without drawing
- What happened: the wallpaper's checks read its CSS (an inline SVG, the right opacity) and passed, but nothing showed: one pattern character, `</>`, made the SVG invalid, and browsers drop an invalid image without an error. A screenshot showed plain background.
- Why: the checks read the CSS that asks for the pattern, not the pixels it produces. This is P11 again.
- What we changed: fixed the escape; AC-05.23 counts real screenshot pixels that differ from the background. For anything visual, at least one check looks at the rendered result.
- Status: → P11 (applied)

### 2026-12-16 · A package was used without Riaz's go
- What happened: the favicon script and a wallpaper check imported `sharp`, an image package Astro installs only optionally. It was never approved or declared, so a missing optional install would have broken a whole test file. The reviewer caught it.
- Why: "already in node_modules" was treated as "already approved".
- What we changed: both now use Playwright (approved). A package counts as added when our code imports it, whether or not something else installs it.
- Status: → P13

### 2026-12-17 · A short animation was over before the check looked
- What happened: AC-05.7 passed locally but failed in CI WebKit. It read the window's animations after the click returned; on the slower CI runner the 150ms animation had already finished, so the list was empty.
- Why: the check read a short-lived state at a later moment instead of when it happens.
- What we changed: the check records the animations at `animationstart`, then waits for the record. Passed 20 runs in both browsers; still fails in both with the animation removed.
- Status: → P12
- Follow-up (same day): a guess, "CI's Linux WebKit reports reduced motion", was written up as the cause and passed CI once by luck. A diagnostic run on a throwaway branch showed the real cause: CI WebKit draws no frame for about 0.5s after the router swap, so the 150ms animation starts and ends between two frames (both events fire at the same moment) and `getAnimations()` never lists it. The frame-sampling AC-05.14 had the same weakness. Fix: AC-05.7 uses `animationend`'s `elapsedTime` (the animation's own length); AC-05.14 counts the view transition's animations at its `ready` promise. Motion stays pinned (P12). Lesson: diagnose in the failing environment before writing up a cause.

### 2026-12-17 · Old course pages were deleted, not kept
- What happened: the sixth council found the old COMP213 course pages had been deleted from the repo on 2026-12-03 (kept only in git history). Riaz's rule is to make old pages unreachable without deleting their files.
- Why: "moved out of the site" was done as a deletion; the rule wasn't written in `decisions.md`, so nothing checked it.
- What we changed: restored all 44 files, unchanged, to `archive/comp213-course/` (not published); the rule is now D80.
- Status: Open (first time)

### 2026-12-18 · The first smoke check covered less than it promised
- What happened: the section reviewer found the real-build smoke check skipped the Not found page, didn't check favicons, stylesheets or scripts by address, could miss other-site requests that only happen at phone size or lazily, and read the workflow in a way that common YAML spellings would break.
- Why: the check was written from the happy path (links and images on desktop pages), not from every way a page can name a file (P8).
- What we changed: AC-08.3 checks every same-site address a page names plus every failed load; AC-08.6 covers the Not found page; AC-08.7 scans every built file for other-site addresses; the workflow reader handles inline and quoted `on:` and was proven against edits that must still pass.
- Status: → P8 (seen again)

# Decisions log

**This file is the source of truth.** If a spec file disagrees with this log, the log wins. Fix the spec file and note the mismatch in `docs/process/friction-log.md`.

Each decision has an ID. Spec files refer to it (e.g. "see D52") instead of repeating the reasoning.

**Labels:** D = decision · O = open item (to decide) · S = a size in the test matrix (`01`). P labels belong to `docs/process/patterns.md`, not this file. IDs are never reused, even when a decision is superseded or an open item is closed.

Status words: **Decided** (agreed by Riaz) · **Proposed** (suggested, not yet confirmed) · **To decide** (open, must not be guessed) · **Superseded** (replaced; kept at the bottom for history).

## Status

Progress and order of work: see `docs/roadmap.md`.

---

## Direction

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D51 | **Desktop style, like posthog.com.** The site looks like a computer desktop: a top bar, icons on a wallpaper, and windows that open over it. There is no drawn device. This replaces the drawn iPhone on a stage and everything tied to it (see "Superseded" below). | Decided | 2026-12-15 |
| D63 | **What the first release (MVP) is.** The desktop view (D53) and phone view (D55) with About, Resume, Blog and projects (D57), each window with its own address (D56), published on GitHub Pages (D70) and passing its Playwright checks (D49). It goes live with Riaz's real content (D81). Nothing outside GitHub Pages: no LinkedIn, Instagram or other social media checks before launch. | Decided | 2026-12-15 |

## Who gets what

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D52 | **Two views, chosen by size only.** The **phone view** is used when the viewport is under **768px wide**, or under **500px tall** (a phone in landscape). Every other viewport gets the **desktop view**, including tablets 768px wide or more. Input type (touch or mouse) is not checked. The view follows the viewport live as it is resized or turned. | Decided | 2026-12-15 |
| D9 | **Android.** Android phones and tablets get the same site as everyone else. Android-specific styling comes after the first release. | Decided | handoff; reworded 2026-12-15 |
| D11 | **Nothing is remembered between visits** (no cookies, no local storage). The one exception is the router's scroll positions in session storage, which belong to one browser tab and are wiped when it closes (O26). | Decided | handoff; reworded 2026-12-15 |
| D26 | **No zoom or bounce blocking.** Pinch zoom, double-tap zoom and page bounce all behave as the browser normally does. | Decided | 2026-12-04 |

## The desktop and phone views

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D53 | **Desktop view.** A top bar across the top with Riaz's name on the left. Icons in a column down the left side; if they don't fit, they wrap into more columns (D59). Behind them, a dark wallpaper with a faint, still green code pattern (no animation). | Decided | 2026-12-15 |
| D54 | **Windows (desktop view).** A window has a title bar showing its title and a close icon (X). It opens centred horizontally at **60% of the viewport width** (value found with the prototype). If centring would cover any icon, it moves right just enough to clear the icons (keeping a 24px gap). Vertically it fills the space below the top bar, leaving a **24px** gap above and below. Its content scrolls inside it. When icons wrap into more columns and 60% no longer fits to their right, the window narrows to fill the space right of the icons, keeping its 24px gaps (O27). No dragging, resizing or maximise in the first release. Icons are never covered and stay clickable while a window is open: opening another icon replaces the window. | Decided | 2026-12-15 |
| D21 | **One window at a time.** Closed with the close icon or the Esc key. | Decided | 2026-12-04; reworded 2026-12-15 |
| D55 | **Phone view.** The top bar, then the icons in a grid of **88px-wide cells** (spacing between icons included in the 88px) with 16px side padding, as many per row as fit (more per row on wider screens, never stretched). A window fills the screen below the top bar, with the same title bar and close icon. | Decided | 2026-12-15 |
| D77 | **Phone view: icons behind a window are out of reach.** While a window is open in the phone view, it covers the icons, so they can't be reached with Tab or by screen readers; closing the window makes them usable again. The desktop view is unchanged: its icons stay usable beside the window (D54). | Decided | 2026-12-16 |
| D74 | **Phone screens.** Heights use dynamic viewport height (dvh), so nothing is cut off when mobile toolbars expand or collapse. The viewport meta tag includes `viewport-fit=cover`, and the top bar and windows stay clear of safe areas. No view ever scrolls horizontally. | Decided | 2026-12-15 |
| D62 | **Changing view with a window open** (e.g. a browser window resized below 768px) keeps the same window open; only its size and position change. | Decided | 2026-12-15 |
| D23 | Each app's content is written once and shown in a window in either view. | Decided | 2026-12-04; reworded 2026-12-15 |

## Addresses and Back

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D56 | **Every window has its own address, and Back works.** About is `/`, Resume `/resume/`, Blog `/blog/`, a post `/blog/<post-id>/`, a project `/projects/<project-id>/`. Opening a window adds an entry to the browser history, so Back returns to the previous window. Closing a window shows the bare desktop and adds a history entry at `/`, marked in the browser's history state as "closed". Back from there returns to the window that was closed. Loading or reloading `/` always opens the About window; only the in-page close shows a bare desktop. Every address works when loaded directly or shared. | Decided | 2026-12-15 |
| D60 | **Each app has a permanent ID**, used in its address (D56). About, Resume and Blog have the fixed IDs `about`, `resume` and `blog` (About's address is `/`, D56). A project's or post's ID is set once in its content file and never changes, even if its title does. | Decided | 2026-12-15 |
| D61 | **Coming back from a live project** with Back returns to that project's window, at its address (D56). | Decided | 2026-12-15 |
| D64 | **Unknown addresses** show the desktop with a "Not found" window that links to `/`. | Decided | 2026-12-15 |

## Apps

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D57 | **The icons, in order:** About, Resume, Blog, then one icon per project in Riaz's chosen order (D41). There is exactly one About, one Resume and one Blog. No dock and no folders. | Decided | 2026-12-15 |
| D65 | **The About app** holds a short introduction to Riaz. It is the window shown at `/` (D56). | Decided | 2026-12-15 |
| D58 | **The Blog app** opens a window listing the posts, newest first (D41), each as a link showing its title and date. Opening a post shows it in the same window, at its own address (D56). With zero posts, the Blog icon is not shown, and `/blog/` still opens the Blog window with the text "No posts yet." | Decided | 2026-12-15 |
| D75 | **Window titles and post navigation.** Window titles: About, Resume, Blog, the post's title, the project's name (D38), and Not found (D64). A post's window has an "All posts" link back to the Blog window at `/blog/`. | Decided | 2026-12-15 |
| D76 | **Keyboard.** Tab moves through the icons in order (D57); Enter or Space opens one. When a window opens, focus moves into it (to its title); when it closes, focus goes to the icon of the app the window belonged to (the Blog icon for a post), or to the first icon for the Not found window and after Back or Forward to the bare desktop. Esc closes (D21). | Decided | 2026-12-15; reworded 2026-12-16 |
| D59 | **Too many items.** Icons wrap into more columns (desktop view) or rows (phone view). Long lists and long content scroll inside the window. No pages and no limit. | Decided | 2026-12-15 |
| D35 | **One kind of project.** Every project is live: anyone can view or use it, such as a website or an App Store app. | Decided | 2026-12-06 |
| D36 | **Projects open, then launch.** A project opens in a window showing its information. Its **launch button** opens the live project in the same tab: the App Store page for an app, or the website itself. | Decided | 2026-12-06; reworded 2026-12-15 |
| D37 | **Getting back from a project.** Visitors return with the browser's Back button or the phone's own navigation. Every website project shows a "Return to portfolio" link, which Riaz adds to each website. | Decided | 2026-12-06 |
| D38 | **What a project shows.** Required: name, icon, one-line summary, launch address (App Store page or website), a short write-up, and the tools used. Optional: source code link, screenshots, year. The project's name is also its icon label and window title. An optional part a project doesn't have is left out entirely, with no empty heading or placeholder. | Decided | 2026-12-06; reworded 2026-12-15 |
| D39 | **What a post shows.** Title, date and text. | Decided | 2026-12-06; reworded 2026-12-15 |
| D43 | **No two posts share a date.** Riaz publishes at most one post a day, so no tie-break rule is needed. If it happens anyway, same-date posts are ordered by title, A to Z. | Decided | 2026-12-06 |
| D44 | **The launch button names where it goes.** It reads **View on App Store** for an App Store project and **Visit website** for a website project. There is no other marker. | Decided | 2026-12-07 |
| D40 | **What the Resume app holds.** Riaz's resume content (the resume written out as text), a "Download PDF" button, and links to GitHub, LinkedIn and email. LinkedIn and email are shown only once Riaz sets them (D78). No phone number or home address. | Decided | 2026-12-06; reworded 2026-12-16 |
| D78 | **No placeholder contact links.** LinkedIn and email are optional in the resume's content; one that isn't set is left out entirely, like a project's optional parts (D38). Until Riaz adds the real ones, the live resume links to GitHub only. | Decided | 2026-12-16 |
| D41 | **Order.** Projects appear in an order Riaz chooses, strongest first. Posts appear newest first. | Decided | 2026-12-06 |
| D42 | **Same apps everywhere.** The desktop view and the phone view show the same icons in the same order. | Decided | 2026-12-06; reworded 2026-12-15 |
| D66 | **Placeholder content until Riaz fills it in.** Lorem ipsum text: 3 projects (2 websites, 1 App Store app), the About text, a resume with a placeholder PDF, and 2 posts. It lives in the repo only and never goes live: the go-live waits for the real content (D81). | Decided | 2026-12-15; reworded 2026-12-18 |

## Look and feel

Details and exact values live in `05-design-system.md`.

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D67 | **Colours: muted cyberpunk.** Dark, green, Matrix-like, professional, not neon. Background `#0B0F0C`, windows `#131A15`, raised parts `#1E2A22`, borders `#3A4F40`, accent `#6FBF7E`, text `#D6E2D8`; plus two derived shades so contrast passes: muted text `#8FA596` and control edges `#5E7A64`. Contrast follows WCAG 2.2 AA: text at least 4.5:1 against its background; the edges of buttons and other controls, and focus rings, at least 3:1; purely decorative borders are exempt. | Decided | 2026-12-15 |
| D68 | **Type, icons, text and motion.** System fonts only (nothing downloaded): the system sans-serif for text, system monospace for titles. Simple line icons drawn in code (SVG) for About, Resume (a document) and Blog. Each project's icon is its own image (D38); until Riaz supplies them, projects use dummy placeholder images. Sentence case for labels and buttons. Dates read like "15 Dec 2026". Windows fade and scale in over **150ms**; with reduced motion they appear without animation. Tap targets are at least 44px; every control has a visible focus ring. | Decided | 2026-12-15 |
| D79 | **Favicon.** The letters "RK" in a monospace style, accent green on the dark background, drawn as shapes (not a font) so they look the same everywhere. Served as an SVG, a `favicon.ico` for browsers that ask for it, and a 180px home-screen icon for iPhones. | Decided | 2026-12-16 |

## Build and publish

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D69 | **Tech stack: Astro, with React islands where needed.** Astro builds every page to plain HTML ahead of time. The first release ships no React: its interactive parts (opening, closing, Esc, focus) are Astro's client router plus a little plain script, about 7 KB (O25). React stays installed for any later part that needs it. Navigation between windows keeps the top bar and icons in place without a full reload, using Astro's client router (trial build in `06-tech-stack.md`). Chosen for speed: the less JavaScript a page sends, the faster it is on GitHub Pages. Details in `06-tech-stack.md`. | Decided | 2026-12-15 |
| D71 | **Speed budget.** Every page sends at most **80 KB of JavaScript**, measured by gzip-compressing the built JavaScript files a page loads, and checked by an automated test. | Decided | 2026-12-15 |
| D70 | **Publishing.** GitHub Actions builds the site, runs the Playwright checks, and publishes it to GitHub Pages. If any check fails, nothing is published. Until go-live (D81), publishing runs only when started by hand, so the old teaser page stays live; from go-live on, it runs on every push to `main`. Only the built site is published; `docs/`, tests and tooling are not. The GitHub Pages source is set to "GitHub Actions". | Decided | 2026-12-15; reworded 2026-12-18 |
| D49 | **Playwright is the test tool.** Automated checks run in Playwright, in Chromium and WebKit (close to Safari, not identical), on Riaz's Mac and on GitHub Actions. Every test is proven able to fail (P6). Real-device manual checks still apply. | Decided | 2026-12-08; reworded 2026-12-15 |
| D72 | **The old teaser page is archived, not deleted.** The "under construction" page that was live before the new site is moved to `archive/` with its history and is not published. | Decided | 2026-12-15 |
| D80 | **Old pages are kept, never deleted.** Riaz's rule: a page from an earlier site is made unreachable, and its files are kept. The old COMP213 course pages (the site before the teaser) are kept in `archive/comp213-course/`, unchanged, and are not published (D70). The old `patchwork` repo's page (`/patchwork/`) is offline: its `gh-pages` branch was renamed `archive` and GitHub Pages switched off for that repo; its files are unchanged. | Decided | 2026-12-17; patchwork 2026-12-18 |
| D81 | **Go-live waits for the real content.** The Launch prep section (7) prepares everything; the go-live (switching publishing to every push to `main`, which replaces the teaser page) is its own step (section 8), done only when Riaz says the real content is in. Until then the teaser stays live and nothing is published. | Decided | 2026-12-18 |
| D82 | **iPhone checks.** Before go-live, Claude drives Riaz's iOS Simulator against the local preview (`npm run preview`) for the iPhone manual checks; right after go-live, a short repeat on the live site. VoiceOver and how scrolling and tapping feel are checked by Riaz on a real iPhone (the Simulator has no VoiceOver). Riaz reads the resume and PDF before go-live. | Decided | 2026-12-18 |
| D83 | **`main` requires the Test check.** A pull request into `main` can't be merged until the Test workflow passes (a GitHub branch rule; Riaz can override as admin). | Decided | 2026-12-18 |

## Process

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D29 | Specs live in `docs/spec/`. The order of work lives in `docs/roadmap.md`. Retired specs move to `docs/spec/retired/`. | Decided | handoff + 2026-12-07; reworded 2026-12-15 |
| D30 | Agents: one main builder (full context), a fresh-context reviewer, a verifier running automated checks. A **council** reviews for drift: three fresh-context agents, read-only, each with one lens: **Opus = architect** (conflicts between files and decisions, one idea with two names), **Sonnet = tester** (checks that aren't single pass/fail, test-matrix gaps), **Haiku = fresh reader** (anything a builder would have to guess). Findings are merged, de-duplicated and ranked by severity. | Decided | handoff + 2026-12-04 |
| D73 | **Build flow.** The work is split into sections (`docs/roadmap.md`), each with its own spec file. Each section is built on its own branch, named `feat/…` (new work), `bug/…` (fixes), `chore/…` (docs, setup, cleanup) or `test/…` (tests only), committed in sensible chunks. The section's spec file is its plan. After a section: a fresh reviewer agent verifies it, every issue is fixed, then it is pushed as a pull request and merged by Claude. Before the next section starts: a council (D30) checks for documentation, spec and scope drift; findings are fixed, committed, pushed and merged. Claude stops and asks Riaz instead of guessing whenever a real decision comes up. Setup packages (Astro, its React integration, React, Playwright) are approved; any other package needs Riaz's go. | Decided | 2026-12-15 |
| D31 | **Commits need Riaz's go, except inside the build flow.** Riaz gave a standing go (2026-12-15) for commits, pushes, pull requests and merges inside the build flow (D73), where each section's spec file is its plan. Anything outside the flow needs a plan shown first and Riaz's go. | Decided | handoff; reworded 2026-12-15 |
| D32 | Friction log + patterns: see `docs/process/`. | Decided | 2026-12-04 |
| D34 | **The glossary holds meanings only.** No decision or open-item IDs, and no rules or values; those live in this file. | Decided | 2026-12-06 |

---

## Open — to decide

Do not guess these. Mark any spec line that depends on them "To decide (O#)".

Every earlier open item (O1–O27) was decided or dropped; see "Changes". Numbers O1–O27 are never reused.

None at the moment.

## Later (after the first release)

Listed in `docs/roadmap.md` ("After the first release").

---

## Changes to earlier decisions

| Date | Was | Now | Why |
| --- | --- | --- | --- |
| 2026-12-04 | Framed mode needs ≥1024 wide and ≥700 tall, else full-screen | D3 (shrink to readable minimum) | Most laptop windows were losing the stage |
| 2026-12-04 | Rotate prompt for anyone in full-screen | D4 (phones/tablets only) | Desktop windows are wider than tall |
| 2026-12-04 | "Touch-primary devices" decided by pointer type alone | D1 (touch main input, or iPad) | iPad + trackpad looks like a mouse |
| 2026-12-04 | Spin "freely in every direction" | D5 (spin and tilt only) | Roll needs its own gesture |
| 2026-12-04 | Apps run inside the device's screen | D20–D22 | The phone screen was too small for content |
| 2026-12-04 | No pinch/double-tap zoom, no rubber-band | D26 (block nothing) | Blocking zoom hurts low-vision visitors |
| 2026-12-06 | D20/D22 chose app window vs app page by device | D20, D22 reworded: by mode | A small desktop window had no stage |
| 2026-12-06 | Placeholder site had Projects and Blog category icons | D28 | One screen is least confusing |
| 2026-12-06 | Glossary entries referenced decision IDs | D34 | The IDs were visual noise for Riaz |
| 2026-12-06 | Process rules labelled P1–P6 here, clashing with `patterns.md` | D29–D34 | One label, one meaning |
| 2026-12-07 | Spec order written in three places | D29 points to `docs/roadmap.md` | One home for the order |
| 2026-12-08 | Rotation part of the first release | D45, D46 | Complexity slowed getting online |
| 2026-12-08 | Drawn iPad and switcher in the first release | D47, D2 reworded | Fewer moving parts |
| 2026-12-08 | D15 Proposed | D15 Decided | Riaz confirmed it |
| 2026-12-08 | Readable minimum, small-window max width, app window size open | D50 | Found with the prototype |
| 2026-12-15 | A drawn iPhone on a stage (framed mode) and a full-screen mode, chosen by device type (D1–D4, D8, D10, D13–D15, D46, D48, D50) | D51 (desktop style like posthog.com), D52 (two views by size), D53–D55 | Riaz chose the posthog.com style; it reads as a professional desktop and drops the device drawing and its sizing rules |
| 2026-12-15 | Rotation and iPad add-ons (D5–D7, D12, D16–D19, D45, D47) | Dropped with the drawn device (D51) | There is no device to rotate or switch |
| 2026-12-15 | Back button and addresses undecided (O1, O20, O24); apps opened without addresses | D56, D60 | Cheap now with Astro, expensive later; Back moves between windows instead of leaving the site |
| 2026-12-15 | Stage inert while an app window is open (D24) | D54 (icons stay clickable; another icon replaces the window) | Matches posthog.com |
| 2026-12-15 | Grid, dock and Blog folder (D27, D28) | D57, D58 (icon column; Blog window lists posts) | No dock or folders in the desktop style |
| 2026-12-15 | Mode change with an app open resets to the home screen (D25) | D62 (same window stays open) | With addresses, the window is the page; nothing needs resetting |
| 2026-12-15 | Open items O9, O10, O13, O14, O15, O16, O21, O22 | O9 → D54, O10 → D64, O13 → D61, O14 → D57, O15 → D58, O16 → D59, O21 and O22 → D68 | Riaz approved Claude's defaults in one table to speed up the first release |
| 2026-12-15 | Open items O4, O7, O17, O23 | Dropped | They only applied to the drawn device, iPad add-on, folder panel or tablet layout |
| 2026-12-15 | In-app browser checks (LinkedIn, Instagram) a first-release gate | D63 (not part of the first release) | Riaz isn't sharing on social media yet |
| 2026-12-15 | Every commit needs a separate go (D31) | D31 reworded, D73 (standing go inside the build flow) | Speed: Riaz handed the build over |
| 2026-12-15 | Council questions: publishing timing, failing tests, project icons, keyboard, empty Blog, icon overlap, animation speed, contrast, the 500px rule, speed budget | D70, D68, D76, D58, D54, D67, D52, D71 | Riaz approved the council's recommendations; project icons use dummy images until Riaz supplies real ones |
| 2026-12-15 | O25 React in the first release; O26 router session storage; O27 window beside wrapped icons | D69 (no React in the first release), D11 (router scroll positions allowed), D54 (window narrows) | Riaz chose the recommendations: React would spend most of the speed budget for no visible gain; the router's per-tab storage remembers nothing between visits |
| 2026-12-15 | `_config.yml` kept project notes off the live site (D33) | D70 (only the built site is published) | The site is now built by GitHub Actions; the Jekyll config no longer applies |
| 2026-12-16 | No favicon (every visit asked for `/favicon.ico` and got an error) | D79 | Riaz chose the "RK" letters over a `>_` prompt or the About icon |
| 2026-12-16 | Placeholder LinkedIn and email links on the live resume (D40, D66) | D78 (left out until real) | Riaz chose the recommendation: nothing fake goes live, and the placeholder LinkedIn address could be a stranger's real profile |
| 2026-12-16 | D76: focus on close went to "the icon that opened it, or the first icon after a direct load" | D76 reworded: the icon of the window's app; the first icon for Not found and after Back/Forward to the bare desktop | Already agreed with the second council's recommendations (2026-12-15) and built that way in `04`; the decision text was never updated |
| 2026-12-16 | Council question: phone icons behind an open window could still be reached with Tab | D77 | Riaz chose the recommendation: keyboard and screen-reader users never land on icons they can't see (WCAG 2.2 "focus not obscured") |
| 2026-12-17 | The old COMP213 course pages were deleted from the repo on 2026-12-03 (kept only in git history) | D80 (restored, unchanged, to `archive/comp213-course/`; not published) | Riaz's rule is to make old pages unreachable without deleting their files; the sixth council found the deletion |
| 2026-12-18 | Go-live with placeholder content at the end of the Launch section (D63, D66, D70) | D81 (go-live waits for the real content; section 8); D63, D66 and D70 reworded to match | Riaz chose to wait rather than publish lorem ipsum under their name, where search engines could index it |
| 2026-12-18 | The old `patchwork` page stayed live at `/patchwork/` | D80 extended (branch renamed, Pages off, files kept) | Riaz chose the recommendation; GitHub refuses to switch off Pages while the branch is named `gh-pages` |

## Superseded

Kept for history. Do not build these. Retired specs: `docs/spec/retired/`.

| ID | Was | Replaced by |
| --- | --- | --- |
| D1 | Phone or tablet vs desktop, by input type | D52 |
| D2 | One full-screen layout with a tablet max width | D55 |
| D3 | Small desktop windows shrink the device to a readable minimum | D52 |
| D4 | Rotate prompt on phones and tablets in landscape | D52 (phones in landscape get the phone view) |
| D5, D7, D16–D19, D45 | Rotating the device (add-on) | Dropped (D51) |
| D6, D12, D47 | Drawn iPad and device switcher (add-on) | Dropped (D51) |
| D8 | Re-check the mode live | D52 |
| D10 | Drawn devices: iPhone and iPad | D51 |
| D13 | Devices always drawn tall | D51 |
| D14 | Stage background blank | D53 |
| D15 | Maximum iPhone frame height ~900px | D51 |
| D20 | Framed mode: app window over the stage | D54 |
| D22 | Full-screen mode: app page | D55 |
| D24 | Stage inert while an app window is open | D54 |
| D25 | Mode change resets to the home screen | D62 |
| D27 | Posts open like any other app | D58 |
| D28 | Grid, dock and Blog folder | D57 |
| D33 | `_config.yml` exclusions | D70 |
| D46 | Build rules for the rotation add-on | Dropped (D51) |
| D48 | The prototype | Done; removed (D51) |
| D50 | Prototype values: 70% readable minimum, 430px, 60% | 60% window width carried into D54; the rest dropped (D51) |

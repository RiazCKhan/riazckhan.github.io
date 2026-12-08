# Decisions log

**This file is the source of truth.** If a spec file disagrees with this log, the log wins. Fix the spec file and note the mismatch in `docs/process/friction-log.md`.

Each decision has an ID. Spec files refer to it (e.g. "see D1") instead of repeating the reasoning.

**Labels:** D = decision · O = open item (to decide). P labels belong to `docs/process/patterns.md`, not this file.

Status words: **Decided** (agreed by Riaz) · **Proposed** (suggested, not yet confirmed) · **To decide** (open, must not be guessed) · **Add-on** (decided, but built after the first release; see D45).

## Status

Progress and order of work: see `docs/roadmap.md`.

---

## Who gets what

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D1 | **Phone or tablet vs desktop.** A visitor is on a *phone or tablet* if touch is their main input, or their device is an iPad (iPads report themselves as Macs, so they need a separate check). They always get **full-screen mode**. Everyone else is on a *desktop* (including touchscreen laptops) and gets **framed mode**. | Decided · *verify on a real iPad with a trackpad attached* | 2026-12-04 |
| D2 | **One full-screen layout.** Everyone in full-screen mode (phones, tablets, and desktop windows below the readable minimum) gets the same layout. It is responsive: it rearranges to fit (e.g. more icons per row on wider screens) and never stretches. On large tablets it has a **maximum width**. Replaces the earlier iPhone and iPad layouts, chosen by a 600 short side. | Decided (maximum width on large tablets: to decide, see O23) | 2026-12-04; reworded 2026-12-08 |
| D3 | **Small desktop windows.** Desktops always get framed mode. The device shrinks to fit the window, down to its **readable minimum**. Below that, the site uses full-screen mode with a **maximum width**, centred. Replaces the earlier "1024 × 700 cutoff". | Decided (values: D50) | 2026-12-04 |
| D4 | **Rotate prompt.** Only phones and tablets held sideways see "Please turn your device upright". Desktop windows never see it. The site stays where it was underneath and carries on when turned back. | Decided | 2026-12-04 |
| D8 | **Re-check live.** The mode is re-checked, and the full-screen layout rearranges, whenever something changes during a visit (window resized, device turned, mouse or trackpad attached). If the device is unlocked when this happens, it locks and resets first (applies once the rotation add-on is built, D45). | Decided | 2026-12-04 |
| D9 | **Android.** Android phones and tablets get the iOS-style full-screen version for now. Android-style devices are Phase 2. | Decided | handoff |

## Devices on the stage (desktop)

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D10 | Devices: iPhone and iPad (iOS style). The first release draws the iPhone only; the iPad is an add-on (D47). | Decided | handoff; reworded 2026-12-08 |
| D11 | **Initial state:** every visit starts on the iPhone, facing front, locked (locked only matters once the rotation add-on is built, D45). Nothing is remembered between visits (no cookies, no storage). | Decided | handoff |
| D12 | **iPad on desktop** changes the home screen's look and size. Apps never open inside the device (see D20). | Decided · **Add-on** (D47) | 2026-12-04 |
| D13 | **Portrait only.** Devices are always drawn tall. (Desktop windows can be any shape.) | Decided | handoff |
| D14 | **Stage background:** blank for now. Designed in the design system (`05`). The current site's matrix-rain background was temporary. | Decided | 2026-12-04 |
| D15 | **Maximum iPhone frame height** about 900px. | Decided | handoff; confirmed 2026-12-08 |
| D47 | **The drawn iPad is an add-on.** In the first release, framed mode shows one drawn device, the iPhone. The drawn iPad on the stage (D12) and the device switcher (D6) are not in the first release: with one device there is nothing to switch to. The iPad and switcher content in the specs is kept, marked add-on. D46's rules (device body and screen separate, size and shape set in one place) also keep the iPad easy to add. What happens if the iPad can't fit at its readable minimum but the iPhone can stays open for the add-on (O4). | Decided | 2026-12-08 |

## Rotating the device (desktop only)

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D5 | **Two axes: spin (Y axis) and tilt (X axis)**, with no angle limits. Roll (Z axis) is removed for now (maybe later). | Decided · **Add-on** (D45) | 2026-12-04 |
| D6 | **Switching device** (iPhone ⇄ iPad) always gives a fresh start: the new device faces front and is locked (facing front and locked only matter once the rotation add-on is built, D45). | Decided · **Add-on** (D47) | 2026-12-04 |
| D7 | **Screen animation while unlocked:** matrix rain plays on the device's screen. Under reduced motion it shows a still frame. | Decided · **Add-on** (D45) | 2026-12-04 |
| D16 | **Lock toggle.** Locked by default. Unlocking enters rotation mode: drag with mouse/trackpad only (no touch, no swipe), home screen paused (inert). Locking snaps back to front in about 0.5s. | Decided · **Add-on** (D45) | handoff |
| D17 | **The lock toggle is the accessibility path.** Locked = fully accessible default. The toggle works with keyboard and screen readers and announces its state. No separate accessibility switch. | Decided · **Add-on** (D45) | handoff |
| D18 | **Reduced motion:** dragging still works, snap-back is instant, screen animation is a still frame. | Decided · **Add-on** (D45) | 2026-12-04 |
| D19 | **Renderer:** CSS 3D for the add-on's first version. WebGL later, keeping the seams listed in `02`. Browsers that can't do CSS 3D show the device facing front with no lock toggle (not a new mode). | Decided · **Add-on** (D45) | handoff + 2026-12-04 |
| D45 | **Rotating the device is an add-on.** Spin, tilt, roll, the lock toggle, rotation mode, snap-back and the matrix-rain screen (D5, D7, D16–D19) are not in the first release. Spec `02` is kept as the ready-made spec for when the add-on is built. Until then the device is flat and always faces front, and the whole home screen is usable and accessible by default. | Decided | 2026-12-08 |
| D46 | **Build with the rotation add-on in mind.** The first release follows four rules so rotation can be added without a rewrite: (1) the device body and the screen are separate parts, and the home screen knows nothing about the device around it; (2) the device's size and shape are set in one place; (3) nothing outside the device is positioned by measuring the device; (4) the fresh start (D8, D25, and D6 with the iPad add-on, D47) is one piece of code that rotation's "face front and lock" can join later. The first release follows these four rules only; the seams listed in `02` apply when the add-on is built. | Decided | 2026-12-08 |

## Apps

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D20 | **Framed mode:** the device is the navigation. Clicking an icon opens the app in an **app window** over the stage, larger than the device and fitting inside the browser window. | Decided | 2026-12-04; reworded 2026-12-06 |
| D21 | **One app window at a time.** Closed with a close icon, or the Esc key. | Decided | 2026-12-04 |
| D22 | **Full-screen mode** (phones, tablets, and desktop windows below the readable minimum): apps open as an **app page**, like a normal website. | Decided | 2026-12-04; reworded 2026-12-06 |
| D23 | Each app's content is written once and shown in either container (app window in framed mode, app page in full-screen mode). | Decided | 2026-12-04 |
| D24 | **While an app window is open**, the stage (device, plus the switcher once the iPad add-on is built, D47, and the lock toggle once the rotation add-on is built, D45) is covered and inert until the window is closed. | Decided | 2026-12-04 |
| D25 | **If the mode changes while an app is open** (e.g. the window shrinks to full-screen), the site resets to the home screen: the app closes and the device is in its initial state. | Decided | 2026-12-04 |
| D26 | **No zoom or bounce blocking.** Pinch zoom, double-tap zoom and page bounce all behave as the browser normally does. Replaces the handoff's "no pinch/double-tap zoom or rubber-band". | Decided | 2026-12-04 |
| D27 | **Posts open like any other app.** A post opens in the app window in framed mode (D20) or as an app page in full-screen mode (D22). | Decided | 2026-12-06 |
| D28 | **One home screen.** The grid holds projects only, one icon per project. The dock holds the Resume app and the Blog folder. The Blog folder holds one icon per post. There is exactly one Resume app and one Blog folder. | Decided | 2026-12-06 |
| D35 | **One kind of project.** Every project is live: anyone can view or use it, such as a website or an App Store app. There is no separate "personal project" kind. | Decided | 2026-12-06 |
| D36 | **Projects open like any other app, then launch.** A project opens in the app window in framed mode (D20) or as an app page in full-screen mode (D22), showing its information. Its **launch button** opens the live project in the same tab: the App Store page for an app, or the website itself. | Decided | 2026-12-06 |
| D37 | **Getting back from a project.** Visitors return with the browser's Back button or the phone's own navigation. Every website project shows a "Return to portfolio" link, which Riaz adds to each website. | Decided | 2026-12-06 |
| D38 | **What a project shows.** Required: name, icon, one-line summary, launch button link (App Store page or website), a short write-up, and the tools used. Optional: source code link, screenshots, year. The project's name is also its icon label. An optional part a project doesn't have is left out entirely, with no empty heading or placeholder. | Decided | 2026-12-06 |
| D39 | **What a post shows.** Title, date and text. Every post icon uses the same image, labelled with the post's title. | Decided | 2026-12-06 |
| D43 | **No two posts share a date.** Riaz publishes at most one post a day, so no tie-break rule is needed. Same-date posts are an accepted edge case. | Decided | 2026-12-06 |
| D44 | **The launch button names where it goes.** It reads **View on App Store** for an App Store project and **Visit website** for a website project. There is no other marker, either in the project info or on the home screen icon. The button's look, and whether labels use sentence or title case, are decided in `05`. | Decided | 2026-12-07 |
| D40 | **What the Resume app holds.** Riaz's resume content (the resume written out as text), a "Download PDF" button, and links to GitHub, LinkedIn and email. No phone number or home address. | Decided | 2026-12-06 |
| D41 | **Icon order.** Projects appear in an order Riaz chooses, strongest first. Posts appear newest first. | Decided | 2026-12-06 |
| D42 | **Same apps everywhere.** The drawn iPhone in framed mode and the full-screen layout (D2) show the same projects, Resume app and Blog folder in the same order. With the iPad add-on (D47), the drawn iPad shows the same too; it simply fits more icons per row. | Decided | 2026-12-06; reworded 2026-12-08 |

## Process

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D29 | Specs live in `docs/spec/`. Body specs first, overview last. The order of work lives in `docs/roadmap.md`. | Decided | handoff + 2026-12-07 |
| D30 | Agents: one main builder (full context), a fresh-context reviewer, a verifier running automated checks. A **council** reviews key specs: three fresh-context agents, read-only, each with one lens: **Opus = architect** (conflicts between files and decisions, one idea with two names), **Sonnet = tester** (checks that aren't single pass/fail, test-matrix gaps), **Haiku = fresh reader** (anything a builder would have to guess, wording a beginner would misread). Findings are merged, de-duplicated and ranked by severity before Riaz sees them. | Decided | handoff + 2026-12-04 |
| D31 | Show the plan before changing anything. Nothing committed or pushed without Riaz's go. | Decided | handoff |
| D32 | Friction log + patterns: see `docs/process/`. | Decided | 2026-12-04 |
| D48 | **A prototype comes before more specs.** A rough, temporary build (see `prototype.md`) tests decisions D1–D4, D8, D11, D13–D15, D20–D26, D45 and D47 on real screens. It lives at an unlinked `/prototype/` address, marked "don't index", and is removed after testing. Changes are previewed first on Riaz's Mac (and Riaz's phone on the same Wi-Fi), and published to GitHub only on Riaz's go. Its code is throwaway: only the values found and Riaz's feedback carry forward, into the specs. Riaz does the manual testing. | Decided | 2026-12-08 |
| D49 | **Playwright is the test tool.** Automated checks run in Playwright, in Chromium and WebKit (close to Safari, not identical), on Riaz's Mac (later possibly on GitHub Actions). It tests the site in a browser, so it does not tie the site to any framework or host. Installed with npm (`package.json`); downloaded files are git-ignored and tooling is excluded from GitHub Pages (D33). Real-device manual checks still apply. Chosen ahead of `06`, which starts from it. | Decided | 2026-12-08 |
| D50 | **Values found with the prototype.** Readable minimum: **70% of real size** (real size = the drawn screen at 390 × 844, an iPhone 14 screen). Full-screen maximum width on small desktop windows: **430px**. App window width: **60% of the browser window's width**, never narrower than the device and always inside the browser window (D20). Chosen by Riaz on a laptop with the prototype (D48). | Decided | 2026-12-08 |
| D33 | **Project notes stay off the live site.** `_config.yml` excludes `docs/`, `CLAUDE.md`, `README.md` and the test tooling (D49) from GitHub Pages, so they return 404 on riazckhan.github.io. They are still readable in the GitHub repo, which is public. | Decided | 2026-12-04 |
| D34 | **The glossary holds meanings only.** No decision or open-item IDs, and no rules or values; those live in this file. | Decided | 2026-12-06 |

---

## Open — to decide

Do not guess these. Mark any spec line that depends on them "To decide (O#)".

Numbers of open items that were decided or dropped (O2, O3, O5, O6, O8, O11, O12, O18, O19) are never reused.

| ID | Question | Where it gets decided |
| --- | --- | --- |
| O1 | Does the browser Back button close the app window? (Ties into URLs and shareable links.) | `04` |
| O4 | **iPad add-on (D47).** If the iPad can't fit at its readable minimum but the iPhone can: hide or disable the iPad option? Not needed for the first release. | When the iPad add-on is built |
| O7 | Exact test size for an unfolded foldable phone. | `01` |
| O9 | App window style (iOS-style card or desktop-style window). Its width is decided (D50); the prototype uses a plain box (D48). | `05` |
| O10 | **Unknown addresses.** Today they show GitHub's standard 404 page. Wanted later: send visitors back to the home page instead. May change when apps get their own addresses (`04`, `06`). | "When things go wrong" spec |
| O13 | When a visitor comes back from a live project, does the site restart in its initial state (D11) or return to the project's app window? Ties into O1. | `04` |
| O14 | Which comes first in the dock: the Resume app or the Blog folder? | `05` |
| O15 | With zero posts, does the Blog folder still show? | `04` |
| O16 | More projects than fit one screen, or more posts than fit the folder panel: scroll, pages, or a limit? | `04` |
| O17 | What happens to an open Blog folder when the device is unlocked (rotation add-on, D45), switched (iPad add-on, D47), or the mode changes? | `04` |
| O20 | Does each app need a permanent ID, for addresses (O1, O10) and coming back (O13)? | `04` |
| O21 | What the Resume app's icon looks like. | `05` |
| O22 | How a post's date is written. | `05` |
| O23 | Maximum width of the full-screen layout on large tablets (D2). Is it the same value as the small-desktop-window maximum width (430px, D50), or separate? Found by trying the prototype's max-width slider on a real tablet (D48). | Prototype / `05` |
| O24 | How does a visitor leave an app page in full-screen mode? (Ties into O1.) The prototype uses a plain close icon (X) as a stand-in (D48). | `04` |

## Parked for later specs

- **`04` app behaviour:** app window vs app page (D20–D25), closing (D21), opening and closing the Blog folder, keyboard access to icons and the Blog folder, O1, O13, O15–O17, O20.
- **`05` design system:** app window style (O9), stage background (D14), tablet full-screen max width (O23), matrix-rain screen animation (add-on, D45, D7), back-of-device logo (add-on, D45), lock toggle (add-on, D45) / switcher (add-on, D47) / app window components (contrast ≥ 4.5:1, tap targets ≥ 44px, focus ring, reduced motion), icon labels too long to fit (e.g. post titles), sentence vs title case for labels and buttons (e.g. the launch button, D44).
- **`06` tech stack:** keeping the resume content and its PDF in step (D40). Starts from the test tool already chosen (D49).
- **"When things go wrong" spec** (later, name agreed): unhappy paths such as unknown addresses (O10), broken links and failed loads.
- **Testing:** check in-app browsers (LinkedIn, Instagram) by hand. This is a first-release gate, not a prototype gate (D48).

## Changes to earlier decisions

| Date | Was | Now | Why |
| --- | --- | --- | --- |
| 2026-12-04 | Framed mode needs ≥1024 wide and ≥700 tall, else full-screen | D3 (shrink to readable minimum) | Most laptop windows were losing the stage; apps now open in windows, so the device only needs readable icons |
| 2026-12-04 | Rotate prompt for anyone in full-screen | D4 (phones/tablets only) | Desktop windows are wider than tall and would wrongly see it |
| 2026-12-04 | "Touch-primary devices" decided by pointer type alone | D1 (touch main input, or iPad) | iPad + trackpad looks like a mouse; touchscreen laptops looked like tablets |
| 2026-12-04 | Spin "freely in every direction" | D5 (spin and tilt only) | Roll needs its own gesture; removed to simplify |
| 2026-12-04 | Apps run inside the device's screen | D20–D22 | The phone screen was too small for content |
| 2026-12-04 | No pinch/double-tap zoom, no rubber-band | D26 (block nothing) | Blocking zoom hurts low-vision visitors; iPhone Safari ignores it anyway |
| 2026-12-06 | D20/D22 chose app window vs app page by device (desktop vs phone or tablet), while `01` chose by mode | D20, D22 reworded: by mode | A small desktop window in full-screen mode has no stage for a window to sit over |
| 2026-12-06 | An app is "a project or post"; placeholder site had Projects and Blog category icons | D28 (projects on the grid, Resume app and Blog folder in the dock) | One screen is least confusing; projects visible with no clicks; the blog grows inside its folder |
| 2026-12-06 | Glossary entries referenced decision IDs | D34 (meanings only) | The IDs were visual noise for Riaz |
| 2026-12-06 | Process rules labelled P1–P6 here, clashing with P1–P4 in `patterns.md` | D29–D34 | One label, one meaning: D for decisions, P for patterns |
| 2026-12-07 | Spec order written in CLAUDE.md, D29 and the Status table | D29 points to `docs/roadmap.md` | One home for the order; the roadmap holds milestones and status |
| 2026-12-08 | Rotating the device (D5, D7, D16–D19) part of the first release | D45 (add-on, built later), D46 (build rules) | Rotation added complexity that slowed getting the site online; nothing else depends on it |
| 2026-12-08 | Drawn iPad and device switcher (D6, D12) part of the first release; full-screen chose an iPhone or iPad layout by a 600 short side (D2) | D47 (drawn iPad and switcher are an add-on), D2 reworded (one responsive full-screen layout); D8, D10, D24, D42, D46 and O17 reworded to match; O4 kept open for the iPad add-on | Fewer moving parts to get online sooner; a second drawn device can return as an add-on like rotation |
| 2026-12-08 | Maximum iPhone frame height ~900px was Proposed | D15 Decided | Riaz confirmed it while planning the prototype |
| 2026-12-08 | Readable minimum, small-window max width and app window size were open (O2, O3, O9 size) | D50: 70%, 430px, 60% | Found by Riaz with the prototype's sliders |

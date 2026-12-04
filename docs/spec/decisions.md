# Decisions log

**This file is the source of truth.** If a spec file disagrees with this log, the log wins. Fix the spec file and note the mismatch in `docs/process/friction-log.md`.

Each decision has an ID. Spec files refer to it (e.g. "see D1") instead of repeating the reasoning.

Status words: **Decided** (agreed by Riaz) · **Proposed** (suggested, not yet confirmed) · **To decide** (open, must not be guessed).

## Status (updated 2026-12-04)

| Spec | State |
| --- | --- |
| 00 glossary | Done (draft) |
| 01 viewports | Done (draft) |
| 02 3D devices | Done (draft) |
| **03 app model** | **Next**: what an "app" is (icon, name, content, project or post) |
| 04 app behaviour | Not started |
| 05 design system | Not started |
| 06 tech stack | Not started |
| "When things go wrong" | Not started (see O10) |
| Overview | Last |

Small to-dos:
- `README.md` still describes the old COMP213 course page. Rewrite it for the portfolio.

---

## Who gets what

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D1 | **Phone or tablet vs desktop.** A visitor is on a *phone or tablet* if touch is their main input, or their device is an iPad (iPads report themselves as Macs, so they need a separate check). They always get **full-screen mode**. Everyone else is on a *desktop* (including touchscreen laptops) and gets **framed mode**. | Decided · *verify on a real iPad with a trackpad attached* | 2026-12-04 |
| D2 | **iPhone or iPad layout in full-screen.** If the window's short side is **600 or more**, use the iPad layout; otherwise the iPhone layout. Uses the *window* size, so iPad split screen can get the iPhone layout. Both layouts are responsive (they rearrange to fit, never stretch), and the iPad layout must work from 600 wide. *Why 600: Android itself treats a screen as a tablet from a 600 short side, so small Android tablets and unfolded foldables get the tablet layout too; every iPad (smallest: iPad mini, 744) is above it.* | Decided | 2026-12-04 |
| D3 | **Small desktop windows.** Desktops always get framed mode. The device shrinks to fit the window, down to its **readable minimum**. Below that, the site uses full-screen mode with a **maximum width**, centred. Replaces the earlier "1024 × 700 cutoff". | Decided (minimum value: to decide, see O2) | 2026-12-04 |
| D4 | **Rotate prompt.** Only phones and tablets held sideways see "Please turn your device upright". Desktop windows never see it. The site stays where it was underneath and carries on when turned back. | Decided | 2026-12-04 |
| D8 | **Re-check live.** The mode and layout are re-checked whenever something changes during a visit (window resized, device turned, mouse or trackpad attached). If the device is unlocked when this happens, it locks and resets first. | Decided | 2026-12-04 |
| D9 | **Android.** Android phones and tablets get the iOS-style full-screen version for now. Android-style devices are Phase 2. | Decided | handoff |

## Devices on the stage (desktop)

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D10 | Devices for MVP: iPhone and iPad (iOS style). | Decided | handoff |
| D11 | **Initial state:** every visit starts on the iPhone, facing front, locked. Nothing is remembered between visits (no cookies, no storage). | Decided | handoff |
| D12 | **iPad on desktop** changes the home screen's look and size. Apps never open inside the device (see D20). | Decided | 2026-12-04 |
| D13 | **Portrait only.** Devices are always drawn tall. (Desktop windows can be any shape.) | Decided | handoff |
| D14 | **Stage background:** blank for now. Designed in the design system (`05`). The current site's matrix-rain background was temporary. | Decided | 2026-12-04 |
| D15 | **Maximum iPhone frame height** about 900px. | Proposed | handoff |

## Rotating the device (desktop only)

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D5 | **Two axes: spin (Y axis) and tilt (X axis)**, with no angle limits. Roll (Z axis) is removed for now (maybe later). | Decided | 2026-12-04 |
| D6 | **Switching device** (iPhone ⇄ iPad) always gives a fresh start: the new device faces front and is locked. | Decided | 2026-12-04 |
| D7 | **Screen animation while unlocked:** matrix rain plays on the device's screen. Under reduced motion it shows a still frame. | Decided | 2026-12-04 |
| D16 | **Lock toggle.** Locked by default. Unlocking enters rotation mode: drag with mouse/trackpad only (no touch, no swipe), home screen paused (inert). Locking snaps back to front in about 0.5s. | Decided | handoff |
| D17 | **The lock toggle is the accessibility path.** Locked = fully accessible default. The toggle works with keyboard and screen readers and announces its state. No separate accessibility switch. | Decided | handoff |
| D18 | **Reduced motion:** dragging still works, snap-back is instant, screen animation is a still frame. | Decided | 2026-12-04 |
| D19 | **Renderer:** CSS 3D for MVP. WebGL later, keeping the seams listed in `02`. Browsers that can't do CSS 3D show the device facing front with no lock toggle (not a new mode). | Decided | handoff + 2026-12-04 |

## Apps

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| D20 | **Desktop:** the device is the navigation. Tapping an icon opens the app in an **app window** over the stage, larger than the device and fitting inside the browser window. | Decided | 2026-12-04 |
| D21 | **One app window at a time.** Closed with a close icon, or the Esc key. | Decided | 2026-12-04 |
| D22 | **Phones and tablets:** apps open in the view as an **app page**, like a normal website. | Decided | 2026-12-04 |
| D23 | Each app's content is written once and shown in either container (window on desktop, page on phones/tablets). | Decided | 2026-12-04 |
| D24 | **While an app window is open**, the stage (device, switcher, lock toggle) is covered and inert until the window is closed. | Decided | 2026-12-04 |
| D25 | **If the mode changes while an app is open** (e.g. the window shrinks to full-screen), the site resets to the home screen: the app closes and the device is in its initial state. | Decided | 2026-12-04 |
| D26 | **No zoom or bounce blocking.** Pinch zoom, double-tap zoom and page bounce all behave as the browser normally does. Replaces the handoff's "no pinch/double-tap zoom or rubber-band". | Decided | 2026-12-04 |

## Process

| ID | Decision | Status | Date |
| --- | --- | --- | --- |
| P1 | Specs live in `docs/spec/`. Body specs first, overview last. Order: 00 glossary → 01 viewports → 02 3D devices → 03 app model → 04 app behaviour → 05 design system → 06 tech stack → overview. | Decided | handoff |
| P2 | Agents: one main builder (full context), a fresh-context reviewer, a verifier running automated checks. A **council** reviews key specs: three fresh-context agents, read-only, each with one lens: **Opus = architect** (conflicts between files and decisions, one idea with two names), **Sonnet = tester** (checks that aren't single pass/fail, test-matrix gaps), **Haiku = fresh reader** (anything a builder would have to guess, wording a beginner would misread). Findings are merged, de-duplicated and ranked by severity before Riaz sees them. | Decided | handoff + 2026-12-04 |
| P3 | Show the plan before changing anything. Nothing committed or pushed without Riaz's go. | Decided | handoff |
| P4 | Friction log + patterns: see `docs/process/`. | Decided | 2026-12-04 |
| P5 | **Project notes stay off the live site.** `_config.yml` excludes `docs/`, `CLAUDE.md` and `README.md` from GitHub Pages, so they return 404 on riazckhan.github.io. They are still readable in the GitHub repo, which is public. | Decided | 2026-12-04 |

---

## Open — to decide

Do not guess these. Mark any spec line that depends on them "To decide (O#)".

| ID | Question | Where it gets decided |
| --- | --- | --- |
| O1 | Does the browser Back button close the desktop app window? (Ties into URLs and shareable links.) | `04` |
| O2 | The **readable minimum**: the smallest the drawn device may get before switching to full-screen. Placeholder: ~75% of real size. | `05` |
| O3 | Maximum width for full-screen mode on small desktop windows. | `05` |
| O4 | If the iPad can't fit at its readable minimum but the iPhone can: hide or disable the iPad option? | `01` |
| O7 | Exact test size for an unfolded foldable phone. | `01` |
| O9 | App window size and style (iOS-style card or desktop-style window). | `05` |
| O10 | **Unknown addresses.** Today they show GitHub's standard 404 page. Wanted later: send visitors back to the home page instead. May change when apps get their own addresses (`04`, `06`). | "When things go wrong" spec |

## Parked for later specs

- **`03` app model:** what an "app" is (icon, name, content, type: project or post).
- **`04` app behaviour:** app window vs app page (D20–D25), closing (D21), O1.
- **`05` design system:** app window size and style (O9), stage background (D14), readable minimum (O2), full-screen max width (O3), matrix-rain screen animation (D7), back-of-device logo, lock toggle / switcher / app window components (contrast ≥ 4.5:1, tap targets ≥ 44px, focus ring, reduced motion).
- **"When things go wrong" spec** (later, name agreed): unhappy paths such as unknown addresses (O10), broken links and failed loads.
- **Testing:** check in-app browsers (LinkedIn, Instagram) by hand.

## Changes to earlier decisions

| Date | Was | Now | Why |
| --- | --- | --- | --- |
| 2026-12-04 | Framed mode needs ≥1024 wide and ≥700 tall, else full-screen | D3 (shrink to readable minimum) | Most laptop windows were losing the stage; apps now open in windows, so the device only needs readable icons |
| 2026-12-04 | Rotate prompt for anyone in full-screen | D4 (phones/tablets only) | Desktop windows are wider than tall and would wrongly see it |
| 2026-12-04 | "Touch-primary devices" decided by pointer type alone | D1 (touch main input, or iPad) | iPad + trackpad looks like a mouse; touchscreen laptops looked like tablets |
| 2026-12-04 | Spin "freely in every direction" | D5 (spin and tilt only) | Roll needs its own gesture; removed to simplify |
| 2026-12-04 | Apps run inside the device's screen | D20–D22 | The phone screen was too small for content |
| 2026-12-04 | No pinch/double-tap zoom, no rubber-band | D26 (block nothing) | Blocking zoom hurts low-vision visitors; iPhone Safari ignores it anyway |

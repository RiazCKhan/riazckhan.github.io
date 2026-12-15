> **Retired 2026-12-15 (D51).** The site switched to a desktop style with no drawn device. Kept for history only; do not build from this file. Decision IDs here may be superseded; see `decisions.md`.

# Prototype brief

Status: Draft · Decisions live in `decisions.md` (this file applies them; see D48) · Owner: Riaz

## Summary

A rough, temporary build that puts the decisions so far on real screens before more specs are written. The device is a plain box showing a few placeholder icons; one of them opens an app. It is thrown away after testing: only the values found and Riaz's feedback carry forward, into the specs.

## Questions it answers

1. Do framed mode and full-screen mode switch at the right times on real laptops, phones and tablets? (D1, D3, D8)
2. What is the readable minimum? *Answered: D50.*
3. What is the maximum width of full-screen mode on small desktop windows, and on large tablets? Try the two cases one at a time; whether they share a value is part of the question. *Small windows answered: D50. Tablets still open (O23).*
4. What size should the app window be? *Answered: D50.*
5. Do the app window and app page open, close and reset as decided? (D20–D25)
6. Do the one full-screen layout and the rotate prompt behave on real phones and tablets? (D2, D4)

## In

- A blank stage with one drawn device: a plain box at iPhone proportions (D13, D14, D47). **Real size** means the box's screen is 390 × 844 CSS pixels, the size of an iPhone 14 screen. The box has no separate frame: the box itself is the drawn device, and it is never taller than D15 allows.
- **Placeholder home screen:** six grey square icons labelled "App 1" to "App 6", with no status bar or dock. Four icons per row at phone widths; on wider screens the row holds more (up to all six), rearranging rather than stretching (D2). The label text size is a stand-in (the real size is decided in `05`); it is what the readable-minimum slider is judged by. The same icons form the home screen in both modes: inside the box in framed mode, filling the screen in full-screen mode.
- **App 1** opens an app with placeholder text: an **app window** in framed mode, an **app page** in full-screen mode (D20, D22). Apps 2–6 do nothing.
- App window: one at a time, closed with a close icon or the Esc key, stage inert behind it (D21, D24).
- Mode re-checked live; an open app closes if the mode changes (D8, D25).
- Rotate prompt on phones and tablets held sideways (D4).
- Zoom not blocked (D26). Nothing stored between visits (D11).
- The page carries the markers from `01` so checks can find things: `data-mode`, `data-device`, and `data-testid` on `stage`, `device`, `home-screen` and `rotate-prompt`.

## Out

- Rotation and the lock toggle (D45). The drawn iPad and device switcher (D47).
- Real projects, posts, the Resume app and the Blog folder (`03`).
- Design: colours, type, the app window's style (`05`).
- The browser Back button (O1). Pressing Back simply leaves the prototype.
- Automated tests for the phone and tablet checks.

## Temporary parts

All of these are removed in the "Prototype cleanup" milestone.

| Part | What it does | Starting value | Limits | Feeds |
| --- | --- | --- | --- | --- |
| Readable-minimum slider | How small the box may shrink before full-screen mode | 70% of real size (percent of the 390 × 844 screen), the value chosen in D50 | 50%–100% | D50 |
| Max-width slider | Full-screen maximum width; try it on small desktop windows and on tablets | 430px, the value chosen in D50 | 375px–1024px | D50, O23 |
| App-window-size slider | The app window's width, as a percent of the browser window's width; its height fills the browser window minus a margin | 60%, the value chosen in D50 | 40%–95%, and never narrower than the box (D20: larger than the device, inside the browser window) | D50 |
| Close icon (X) on the app page | Stand-in way to leave an app page | — | — | O24 |

- The sliders sit in a small panel, closed by default, so they don't change the layout being tested.
- Slider values can be set in the address, e.g. `/prototype/?min=70&max=430&win=60` (min and win in percent, max in pixels), so a setup can be copied to another device. Nothing is stored (D11).
- Setting the max-width slider below a phone's width makes the "fills the width" check fail at that size. That is expected: note the value, don't log it as a bug.

## How it is tested

1. **Preview:** Claude runs a preview server on Riaz's Mac. Riaz opens it on the Mac, and on Riaz's phone on the same Wi-Fi. Changes show on refresh.
2. **Publish:** when Riaz approves the preview and says go, it is pushed to GitHub and appears at `riazckhan.github.io/prototype/`. Nothing on the main site links to it, and it carries a "don't index" tag so search engines skip it.
3. **Manual testing:** Riaz goes through the checklist below by hand. Sizes from the test matrix in `01` are reached with the browser's device simulator (e.g. Chrome's device toolbar), and on real devices where available. Claude runs the laptop checks and the items marked *(Claude)* with Playwright (D49, `npm test`, tests in `prototype/tests/`) and sends screenshots from `prototype/screenshots/` (not committed).

### Checklist

Each item names the check in `01` it comes from.

**Modes**
- [ ] At every matrix size, the site is in the mode the matrix expects. (AC-01.1)
- [ ] On a laptop, shrinking the window without reloading switches it to full-screen. (AC-01.3) Note the window size where it switches: that is the readable-minimum slider at work (D3).

**Laptop (framed mode)**
- [ ] The iPhone box shows on load. (AC-01.4)
- [ ] The box is fully inside the window at every laptop size. (AC-01.8)
- [ ] On a large monitor (1920 × 1080), the box is no taller than 900px. (AC-01.9)
- [ ] App 1 opens an app window over the stage; the stage can't be clicked behind it; the close icon and Esc both close it. (D20, D21, D24)

**Phones and tablets (full-screen mode)**
- [ ] No stage and no device switcher. (AC-01.10, AC-01.11)
- [ ] At phone sizes, the home screen fills the width. (AC-01.12)
- [ ] On a tablet (M8), with the max-width slider at 516px or more, a row holds all 6 icons, and each icon is the same size as on a phone (60px). At 430px a tablet shows 4 per row, like a phone. *(Claude)* (D2, AC-01.26)
- [ ] Record for later tablet work: on each tablet tried, the max-width value that looks right and the icons per row at that value. (O23)
- [ ] On a phone, the home screen fills the height, with nothing cut off when Safari's address bar moves. (AC-01.13, M-2)
- [ ] On a real notched iPhone (the device simulator doesn't show the notch), nothing is hidden behind the notch or the home bar. (AC-01.15)
- [ ] App 1 opens an app page; the close icon (X) returns to the home screen. (D22, O24 stand-in)
- [ ] Pinch zoom works. (D26)
- [ ] The page settings for safe areas and zoom are correct. *(Claude)* (AC-01.14, AC-01.16)

**Changing size or turning**
- [ ] On a laptop, open App 1, then shrink the window to full-screen: the app closes and the home screen shows. (AC-01.17)
- [ ] A phone or tablet held sideways shows the rotate prompt. (AC-01.18)
- [ ] A laptop window never shows the rotate prompt, whatever its shape. (AC-01.19)
- [ ] On a phone, open App 1, turn sideways, then upright again: the same app page is still showing. (AC-01.20)
- [ ] No sideways scrolling at any size. (AC-01.21)

**First release is flat**
- [ ] No lock toggle and no device switcher on a laptop. (AC-01.22, AC-01.24)
- [ ] Dragging across the box with the mouse never freezes the icons. (AC-01.23)
- [ ] After opening and closing App 1 and reloading, nothing is stored. *(Claude)* (AC-01.25)

**Real devices**
- [ ] If Riaz has an iPad with a trackpad: attaching the trackpad keeps it in full-screen mode. (M-1, optional)

Not in the prototype: AC-01.26 (needs real project icons) and M-3 (LinkedIn and Instagram, a first-release gate).

## When it is done

- The chosen slider values are recorded in `decisions.md`: done for the laptop values (D50); the tablet value (O23) still to come.
- Riaz's feedback is written into the specs it affects, and into the friction log where it caused friction.
- The `prototype/` folder is removed, including its tests; `playwright.config.js` is pointed at the real tests.

## Related

- `decisions.md`: D1–D4, D8, D11, D13–D15, D20–D26, D45, D47, D48, D50; open items O1, O9, O23, O24.
- `01-viewports.md`: modes, test matrix, checks.
- `roadmap.md`: Prototype and Prototype cleanup milestones.

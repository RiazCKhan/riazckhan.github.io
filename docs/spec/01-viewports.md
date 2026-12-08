# 01 · Viewports & Core Experience

Status: Draft · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

The portfolio is presented as an iOS-style device. On a **desktop**, a drawn device sits on a stage and acts as the site's navigation (framed mode); apps open in an app window over it. On a **phone or tablet**, and in desktop windows too small for the device, the site fills the screen and behaves like a normal website (full-screen mode); apps open as an app page.

## Who is visiting (D1)

The site sorts every visitor into one of two kinds of host device:

1. **Phone or tablet:** touch is the main input, *or* the device is an iPad (iPads report themselves as Macs, so they need a separate check). → **Full-screen mode**, always, at any size.
2. **Desktop:** everyone else, including touchscreen laptops. → **Framed mode** (see "Small desktop windows" for the exception).

> ⚠️ Verify on a real iPad with a trackpad attached that it is detected as a tablet. (Manual check M-1.)

## Modes

| | Framed mode | Full-screen mode |
| --- | --- | --- |
| Who | Desktops | Phones and tablets; desktops below the readable minimum |
| What they see | Stage + drawn iPhone (+ device switcher with the iPad add-on, D47; + lock toggle with the rotation add-on, D45) | The home screen filling the viewport, in the one full-screen layout (D2) |
| Opening an app | App window over the stage (D20) | App page, like a normal website (D22) |

## Full-screen layout (D2)

- One layout for everyone in full-screen mode: phones, tablets, and desktop windows below the readable minimum. There is no separate iPad layout.
- It is responsive: it rearranges to fit (e.g. more icons per row on wider screens) and never stretches.
- Maximum width on large tablets: to decide (O23).

## Small desktop windows (D3)

- The drawn device scales to fit the window, down to its **readable minimum** (value: D50).
- Below the readable minimum, the desktop gets full-screen mode with a **maximum width**, centred (value: D50).
- iPad add-on only (D47): what happens if the iPad can't fit at its readable minimum but the iPhone can: to decide (O4).

## Desktop defaults

- Every visit starts on the **iPhone** (D11). In the first release it is the only drawn device; the iPad and the device switcher are an add-on (D47).
- Nothing is stored between visits (no cookies, no local storage).
- iPad add-on only (D47): the device switcher does **not** remember the visitor's choice.

## Orientation (D4, D13)

- Devices are always drawn tall (portrait). Desktop windows can be any shape.
- A **phone or tablet** held in landscape shows the **rotate prompt**: "Please turn your device upright".
- Underneath the prompt, the site stays where it was and carries on when the device is turned back.
- Desktops never show the rotate prompt, whatever the window shape.

## Re-check live (D8)

- The mode is re-checked, and the full-screen layout rearranges, whenever something changes during a visit: window resized, device turned, mouse or trackpad attached.
- Rotation add-on only (D45): if the device is in rotation mode when this happens, it locks and resets first (see `02`).
- If an app is open when the mode changes, the site resets to the home screen in its initial state (D25).

## Full-screen details

- Height uses **dvh**, so nothing is cut off when Safari's address bar expands or collapses.
- The viewport meta tag includes `viewport-fit=cover`; content stays clear of safe areas (`env(safe-area-inset-*)`).
- Zoom and page bounce are **not blocked**: pinch zoom, double-tap zoom and bounce behave as the browser normally does (D26).

## Scaling (framed mode)

- The device scales to fit the window height and stays fully inside the viewport.
- Maximum iPhone frame height ~900px (D15).
- No horizontal scrolling at any size.

## Test matrix

Input: **Touch** = Playwright `hasTouch: true, isMobile: true` (iPad rows use an iPad device profile). **Mouse** = default desktop browser.

| ID | Size (w × h) | Input | Example | Expected mode | Expected result |
| --- | --- | --- | --- | --- | --- |
| M1 | 375 × 667 | Touch | iPhone SE | Full-screen | Full-screen layout |
| M2 | 390 × 844 | Touch | iPhone 14 | Full-screen | Full-screen layout |
| M3 | 430 × 932 | Touch | iPhone Pro Max | Full-screen | Full-screen layout |
| M4 | 844 × 390 | Touch | iPhone, sideways | Full-screen | Rotate prompt |
| M5 | 600 × 960 | Touch | Small Android tablet | Full-screen | Full-screen layout† |
| M6 | To decide (O7) | Touch | Foldable, unfolded | Full-screen | Full-screen layout† |
| M7 | 744 × 1133 | Touch | iPad mini | Full-screen | Full-screen layout† |
| M8 | 820 × 1180 | Touch | iPad Air | Full-screen | Full-screen layout† |
| M9 | 1032 × 1376 | Touch | iPad Pro 13" | Full-screen | Full-screen layout† |
| M10 | 1180 × 820 | Touch | iPad, sideways | Full-screen | Rotate prompt |
| M11 | 1024 × 768 | Mouse | Small laptop | Framed | iPhone on stage |
| M12 | 1280 × 800 | Mouse | Laptop | Framed | iPhone on stage |
| M13 | 1440 × 900 | Mouse | Laptop | Framed | iPhone on stage |
| M14 | 1920 × 1080 | Mouse | Desktop monitor | Framed | iPhone on stage |
| M15 | 1280 × 650 | Mouse | Short laptop window | Framed | iPhone on stage |
| M16 | 800 × 500 | Mouse | Very small window | Full-screen | Full-screen layout, max width |

At the readable minimum in D50, M15 keeps the device (it fits at about 71%) and M16 does not (about 54%).

† May be held to the maximum width on large tablets (O23). Update once it is set.

**Manual checks** (can't be automated):

- **M-1:** real iPad with a trackpad attached → full-screen mode.
- **M-2:** real iPhone in Safari: scroll so the address bar collapses and expands → no content cut off.
- **M-3:** open the site from inside LinkedIn and Instagram → correct mode, no content hidden behind their toolbars. *First-release gate, not needed for the prototype (D48).*

## Acceptance checks

Selectors: the page root carries `data-mode="framed|fullscreen"`. There is no `data-layout`, because there is one full-screen layout (D2). The drawn device carries `data-device="iphone"` (or `"ipad"` with the iPad add-on). Elements use `data-testid`: `stage`, `device`, `device-switcher` (iPad add-on), `lock-toggle` (rotation add-on), `home-screen`, `rotate-prompt`.

**Mode**
- [ ] AC-01.1 · All matrix sizes · `data-mode` equals the matrix's expected mode.
- AC-01.2 · *Retired: there is one full-screen layout (D2), so there is no layout to check. The number is not reused.*
- [ ] AC-01.3 · M12, resize to M16 without reloading · `data-mode` changes from `framed` to `fullscreen`.

**Framed mode**
- [ ] AC-01.4 · M11–M14 · on load, `device` has `data-device="iphone"`.
- [ ] AC-01.8 · M11–M15 · the `device` bounding box is fully inside the viewport.
- [ ] AC-01.9 · M14 · the iPhone `device` height is ≤ 900px (D15).

**Full-screen mode**
- [ ] AC-01.10 · M1–M3, M5, M7–M9 · `stage` is not in the page.
- [ ] AC-01.11 · M1–M3, M5, M7–M9 · `device-switcher` is not in the page.
- [ ] AC-01.12 · M1–M3 · `home-screen` width equals the viewport width.
- *Note: home-screen width at tablet sizes (M5, M7–M9) is to decide (O23). Add a check once the tablet maximum width is set.*
- [ ] AC-01.13 · M2 · `home-screen` height equals `window.innerHeight` (dvh).
- [ ] AC-01.14 · Any size · the viewport meta tag contains `viewport-fit=cover`.
- [ ] AC-01.15 · M2 · the `home-screen` padding uses `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.
- [ ] AC-01.16 · Any size · the viewport meta tag does not contain `user-scalable=no` or `maximum-scale` (zoom not blocked).
- [ ] AC-01.17 · M12, open an app window, resize to M16 · no app is open and `home-screen` is showing (D25).

**Orientation**
- [ ] AC-01.18 · M4, M10 · `rotate-prompt` is visible.
- [ ] AC-01.19 · M11–M16 · `rotate-prompt` is not visible.
- [ ] AC-01.20 · M2, open an app page, resize to M4, then back to M2 · the same app page is showing.

**Layout safety**
- [ ] AC-01.21 · All matrix sizes · `document.documentElement.scrollWidth <= clientWidth` (no horizontal scroll).

**First release without rotation (D45)** · *Remove these two checks when the rotation add-on is built.*
- [ ] AC-01.22 · M11–M14 · on load, `lock-toggle` is not in the page.
- [ ] AC-01.23 · M12 · drag across `device` with the mouse, with no app open · `home-screen` does not have the `inert` attribute.

**First release without the iPad (D47)** · *Remove this check when the iPad add-on is built.*
- [ ] AC-01.24 · M11–M14 · on load, `device-switcher` is not in the page.

**Nothing remembered (D11)**
- [ ] AC-01.25 · M12 · open and close an app window, then reload · `localStorage`, `sessionStorage` and cookies are empty.

**One full-screen layout (D2)**
- [ ] AC-01.26 · M8 · the first row of `project-icon` (selector from `03`) holds more icons than at M2: the layout rearranges rather than stretching. Icon size is decided in `05`.

**iPad add-on (D47)** · *Not in the first release. Run these checks once the iPad add-on is built.*
- [ ] AC-01.5 · M12 · click iPad in `device-switcher` → `device` is the iPad.
- [ ] AC-01.6 · M12 · after AC-01.5, reload → `device` is the iPhone.
- [ ] AC-01.7 · M12 · after using the switcher, `localStorage`, `sessionStorage` and cookies are empty.

## Related

- `decisions.md`: D1–D4, D8, D11, D13, D15, D25, D26, D45, D47, D50; open items O4, O7, O23.
- `02-3d-devices.md`: rotating the drawn device (add-on, D45).
- `04-app-behaviour.md` (to write): app window and app page.
- `05-design-system.md` (to write): tablet full-screen max width (O23), components (contrast ≥ 4.5:1, tap targets ≥ 44px, focus ring).

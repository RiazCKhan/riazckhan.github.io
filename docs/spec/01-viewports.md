# 01 · Viewports & views

Status: Draft, rewritten 2026-12-15 for the desktop style (D51) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

The site looks like a computer desktop (D51). Large viewports get the **desktop view**: a top bar, icons down the left over a wallpaper, and windows floating over it (D53, D54). Small viewports get the **phone view**: the top bar, an icon grid, and windows that fill the space below the top bar (D55). Which view is used depends only on the viewport's size (D52).

## Which view (D52)

| Viewport | View |
| --- | --- |
| Under 768px wide | Phone view |
| Under 500px tall (a phone in landscape) | Phone view |
| Everything else, including tablets 768px wide or more | Desktop view |

- Input type is never checked, and the view follows the viewport live (D52).
- A window that is open stays open when the view changes (D62).

## Desktop view (D53, D54)

- Top bar, icon column and wallpaper: D53.
- Window size and position: D54. Titles: D75.

## Phone view (D55)

- Top bar, icon grid and full-screen windows: D55.
- Dynamic viewport height, `viewport-fit=cover` and safe areas: D74.

## Everywhere

- Zoom and page bounce are not blocked (D26).
- Nothing is stored between visits (D11).
- No horizontal scrolling at any size (D74).

## Test matrix

Input: **Touch** = Playwright `hasTouch: true, isMobile: true`. **Mouse** = default desktop browser.

| ID | Size (w × h) | Input | Example | Expected view |
| --- | --- | --- | --- | --- |
| S1 | 375 × 667 | Touch | iPhone SE | Phone |
| S2 | 390 × 844 | Touch | iPhone 14 | Phone |
| S3 | 430 × 932 | Touch | iPhone Pro Max | Phone |
| S4 | 844 × 390 | Touch | iPhone in landscape | Phone (under 500 tall) |
| S5 | 744 × 1133 | Touch | iPad mini, portrait | Phone (under 768 wide) |
| S6 | 820 × 1180 | Touch | iPad Air, portrait | Desktop |
| S7 | 1180 × 820 | Touch | iPad Air, landscape | Desktop |
| S8 | 1024 × 768 | Mouse | Small laptop | Desktop |
| S9 | 1280 × 800 | Mouse | Laptop | Desktop |
| S10 | 1440 × 900 | Mouse | Laptop | Desktop |
| S11 | 1920 × 1080 | Mouse | Desktop monitor | Desktop |
| S12 | 800 × 500 | Mouse | Small window | Desktop |
| S13 | 700 × 800 | Mouse | Narrow window | Phone |
| S14 | 768 × 1024 | Mouse | Window exactly at the cutoff | Desktop |
| S15 | 767 × 1024 | Mouse | Window just under the cutoff | Phone |
| S16 | 1000 × 499 | Mouse | Short window, just under the height cutoff | Phone |
| S17 | 1000 × 500 | Mouse | Short window, exactly at the height cutoff | Desktop |
| S18 | 412 × 915 | Touch | Android phone (D9) | Phone |

**Manual checks** (can't be automated):

- **MC-01.1:** real iPhone in Safari: scroll a long window so the address bar collapses and expands → nothing cut off.
- **MC-01.2:** real iPhone: turn it to landscape and back with a window open → the same window is still open.
- **MC-01.3:** real iPhone with a notch or Dynamic Island: the top bar's text is not hidden behind it (D74). Playwright resolves safe-area insets to 0, so AC-01.23 checks the wiring and this checks the real result.
- **MC-01.4:** real iPhone: a window's bottom content is not hidden behind the home indicator, and in landscape nothing is hidden behind the notch at the sides (D74).
- **MC-01.5:** real iPhone: pinch zoom works (D26).

## Acceptance checks

Selectors: the page root (`<html>`) carries `data-view="desktop|phone"`. Elements use `data-testid`: `top-bar`, `desktop`, `icons`, `window`, `window-title`, `window-close`.

Each check names its sizes; the input is the one the matrix gives each size. Icon clicks, keyboard, addresses and Back are checked in `04`.

**View**
- [ ] AC-01.1 · All sizes · `data-view` equals the matrix's expected view.
- [ ] AC-01.2 · S9, mouse, resize to S13 without reloading · `data-view` changes from `desktop` to `phone`.
- [ ] AC-01.3 · S2, touch, resize to S4 without reloading · `data-view` stays `phone`.
- [ ] AC-01.4 · S17, mouse, resize to S16 without reloading · `data-view` changes from `desktop` to `phone`.
- [ ] AC-01.5 · S16, mouse, resize to S17 without reloading · `data-view` changes from `phone` to `desktop`.

**Desktop view** · the window checks load `/resume/`
- [ ] AC-01.6 · S6–S12, S14, S17 · `top-bar`'s top edge is at 0.
- [ ] AC-01.7 · S8, S9, S12, S14 · `window` width is 60% of the viewport width, ±2px.
- [ ] AC-01.8 · S9 · `window` is horizontally centred, ±2px (one column of icons leaves room to centre).
- [ ] AC-01.31 · S9 · every `icon` sits in the left 25% of the viewport (one column at laptop size).
- [ ] AC-01.30 · S8, S9, S12, S14 · `window`'s left edge is at least 24px right of the rightmost `icon`'s right edge (D54: never covers icons).
- [ ] AC-01.9 · S8, S9, S12, S14 · `window` top edge is 24px below `top-bar`'s bottom edge, ±2px.
- [ ] AC-01.10 · S8, S9, S12, S14 · `window` bottom edge is 24px above the viewport bottom, ±2px.
- [ ] AC-01.11 · S7, touch, tap the Resume icon · `window` is visible (touch works in the desktop view).

**Phone view** · the window checks load `/resume/`
- [ ] AC-01.12 · S2, S4, S13, S15, S16 · `window` width equals the viewport width.
- [ ] AC-01.13 · S2 · `window` bottom edge equals the browser's inner height (`innerHeight`), ±1px.
- [ ] AC-01.14 · S1 · the first row of `icons` holds 3 icons (D55: 88px cells, 16px side padding).
- [ ] AC-01.15 · S2 · the first row of `icons` holds 4 icons.
- [ ] AC-01.16 · S5 · the first row of `icons` holds 6 icons (all of them; the grid rearranges, it doesn't stretch).
- [ ] AC-01.17 · S4 · the first row of `icons` holds 6 icons.

**View change with a window open (D62)**
- [ ] AC-01.18 · S9, mouse, resize to S13 · `window` is visible.
- [ ] AC-01.19 · S9, mouse, resize to S13 · the address is `/resume/`.
- [ ] AC-01.20 · S13, mouse, resize to S9 · `window` is visible.

**Phone screens (D74) and zoom (D26)**
- [ ] AC-01.21 · S2 · the viewport meta tag contains `width=device-width`.
- [ ] AC-01.22 · S2 · the viewport meta tag contains `viewport-fit=cover`.
- [ ] AC-01.23 · S2, with the page's `--safe-top` custom property set to 47px in the test · `top-bar`'s computed `padding-top` is at least 47px. (The CSS reads every safe-area inset through `--safe-top`, `--safe-right`, `--safe-bottom` and `--safe-left`, which default to `env(safe-area-inset-*)`.)
- [ ] AC-01.24 · S9 · the viewport meta tag does not contain `user-scalable=no` or `maximum-scale`.
- [ ] AC-01.25 · S2 · `body`'s computed `touch-action` is `auto` and `overscroll-behavior` is `auto`.
- [ ] AC-01.26 · All sizes, on `/` and on `/resume/` · `document.documentElement.scrollWidth <= clientWidth`.
- [ ] AC-01.27 · All sizes · `html` and `body` computed `overflow-x` are not `hidden` (so AC-01.26 can't be passed by hiding overflow).
- [ ] AC-01.28 · S1, load the newest post (test content, `03`) · every element inside `window` has a right edge at most the viewport width.

**Nothing remembered (D11)**
- [ ] AC-01.29 · S9, open and close a window, then reload · `localStorage` and cookies are empty, and `sessionStorage` holds only the router's keys (starting `astro:`), as D11 allows.

## Related

- `decisions.md`: D11, D26, D51–D55, D59, D62, D74, D75.
- `03-app-model.md`: which icons and windows exist.
- `04-app-behaviour.md`: opening, closing, addresses and Back.
- `05-design-system.md`: colours, type, icon size, focus rings.

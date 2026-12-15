# 01 · Viewports & views

Status: Draft, rewritten 2026-12-15 for the desktop style (D51) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

The site looks like a computer desktop (D51). Large viewports get the **desktop view**: a top bar, icons down the left over a wallpaper, and windows floating over it (D53, D54). Small viewports get the **phone view**: the top bar, icons in a grid, and windows filling the screen (D55). Which view is used depends only on the viewport's size (D52).

## Which view (D52)

| Viewport | View |
| --- | --- |
| Under 768px wide | Phone view |
| Under 500px tall (a phone held sideways) | Phone view |
| Everything else, including tablets | Desktop view |

- Input type (touch or mouse) is never checked.
- The view follows the viewport live: resizing a window or turning a phone switches view straight away, with no reload.
- A window that is open stays open when the view changes (D62).

## Desktop view (D53, D54)

- Top bar across the top, Riaz's name on the left.
- Icons in a column down the left side of the desktop, wrapping into more columns if they don't fit (D59).
- A window opens centred below the top bar at 60% of the viewport width, never wider than the viewport minus a margin, and never taller than the space below the top bar. Its content scrolls inside it.

## Phone view (D55)

- Top bar across the top.
- Icons in a grid that rearranges to fit and never stretches.
- A window fills the screen below the top bar. Its content scrolls inside it.
- Height uses **dvh**, so nothing is cut off when Safari's address bar expands or collapses.
- The viewport meta tag includes `viewport-fit=cover`; content stays clear of safe areas (`env(safe-area-inset-*)`).

## Everywhere

- Zoom and page bounce are not blocked (D26).
- Nothing is stored between visits (D11).
- No horizontal scrolling at any size.

## Test matrix

Input: **Touch** = Playwright `hasTouch: true, isMobile: true`. **Mouse** = default desktop browser.

| ID | Size (w × h) | Input | Example | Expected view |
| --- | --- | --- | --- | --- |
| S1 | 375 × 667 | Touch | iPhone SE | Phone |
| S2 | 390 × 844 | Touch | iPhone 14 | Phone |
| S3 | 430 × 932 | Touch | iPhone Pro Max | Phone |
| S4 | 844 × 390 | Touch | iPhone, sideways | Phone (under 500 tall) |
| S5 | 744 × 1133 | Touch | iPad mini, upright | Phone (under 768 wide) |
| S6 | 820 × 1180 | Touch | iPad Air, upright | Desktop |
| S7 | 1180 × 820 | Touch | iPad Air, sideways | Desktop |
| S8 | 1024 × 768 | Mouse | Small laptop | Desktop |
| S9 | 1280 × 800 | Mouse | Laptop | Desktop |
| S10 | 1440 × 900 | Mouse | Laptop | Desktop |
| S11 | 1920 × 1080 | Mouse | Desktop monitor | Desktop |
| S12 | 800 × 500 | Mouse | Small window | Desktop |
| S13 | 700 × 800 | Mouse | Narrow window | Phone |

**Manual checks** (can't be automated):

- **MC-01.1:** real iPhone in Safari: scroll a long window so the address bar collapses and expands → nothing cut off.
- **MC-01.2:** real iPhone: turn it sideways and back with a window open → the same window is still open.

## Acceptance checks

Selectors: the page root (`<html>`) carries `data-view="desktop|phone"`. Elements use `data-testid`: `top-bar`, `desktop`, `icons`, `window`, `window-title`, `window-close`.

**View**
- [ ] AC-01.1 · All sizes · `data-view` equals the matrix's expected view.
- [ ] AC-01.2 · S9, resize to S13 without reloading · `data-view` changes from `desktop` to `phone`.
- [ ] AC-01.3 · S2, resize to S4 without reloading · `data-view` stays `phone`.

**Desktop view**
- [ ] AC-01.4 · S8–S12, S6, S7 · `top-bar` is visible at the top of the viewport (its top edge is at 0).
- [ ] AC-01.5 · S9 · every icon in `icons` sits in the left 25% of the viewport.
- [ ] AC-01.6 · S9, load `/resume/` · `window` width is 60% of the viewport width, ±2px.
- [ ] AC-01.7 · S9, load `/resume/` · `window` is horizontally centred, ±2px.
- [ ] AC-01.8 · S8–S12, load `/resume/` · the `window` bounding box is fully inside the viewport, below `top-bar`.

**Phone view**
- [ ] AC-01.9 · S2, load `/resume/` · `window` width equals the viewport width.
- [ ] AC-01.10 · S2, load `/resume/` · `window` bottom edge equals the viewport height (`window.innerHeight`), ±1px.
- [ ] AC-01.11 · S5 and S2 · the first row of `icons` holds more icons at S5 than at S2 (the grid rearranges, it doesn't stretch).
- [ ] AC-01.12 · Any size · the viewport meta tag contains `viewport-fit=cover`.
- [ ] AC-01.13 · S2 · `top-bar` padding uses `env(safe-area-inset-top)`.

**View change with a window open (D62)**
- [ ] AC-01.14 · S9, load `/resume/`, resize to S13 · `window` is visible and the address is still `/resume/`.

**Everywhere**
- [ ] AC-01.15 · Any size · the viewport meta tag does not contain `user-scalable=no` or `maximum-scale` (D26).
- [ ] AC-01.16 · All sizes · `document.documentElement.scrollWidth <= clientWidth` (no horizontal scroll).
- [ ] AC-01.17 · S9 · open and close a window, then reload · `localStorage`, `sessionStorage` and cookies are empty (D11).

## Related

- `decisions.md`: D11, D26, D51–D55, D59, D62.
- `03-app-model.md`: which icons and windows exist.
- `04-app-behaviour.md`: opening, closing, addresses and Back.
- `05-design-system.md`: colours, type, icon size, focus rings.

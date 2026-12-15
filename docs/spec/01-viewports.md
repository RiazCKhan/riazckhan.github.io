# 01 · Viewports & views

Status: Draft, rewritten 2026-12-15 for the desktop style (D51) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

The site looks like a computer desktop (D51). Large viewports get the **desktop view**: a top bar, icons down the left over a wallpaper, and windows floating over it (D53, D54). Small viewports get the **phone view**: the top bar, icons in a grid, and windows filling the screen (D55). Which view is used depends only on the viewport's size (D52).

## Which view (D52)

| Viewport | View |
| --- | --- |
| Under 768px wide | Phone view |
| Under 500px tall (a phone in landscape) | Phone view (Proposed: D52) |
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
| S4 | 844 × 390 | Touch | iPhone in landscape | Phone (under 500 tall; Proposed, D52) |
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

**Manual checks** (can't be automated):

- **MC-01.1:** real iPhone in Safari: scroll a long window so the address bar collapses and expands → nothing cut off.
- **MC-01.2:** real iPhone: turn it to landscape and back with a window open → the same window is still open.
- **MC-01.3:** real iPhone with a notch or Dynamic Island: the top bar's text is not hidden behind it (D74). Not automatable: Playwright resolves safe-area insets to 0.

## Acceptance checks

Selectors: the page root (`<html>`) carries `data-view="desktop|phone"`. Elements use `data-testid`: `top-bar`, `desktop`, `icons`, `window`, `window-title`, `window-close`.

Each check names its sizes; the input is the one the matrix gives each size.

**View**
- [ ] AC-01.1 · All sizes · `data-view` equals the matrix's expected view.
- [ ] AC-01.2 · S9, mouse, resize to S13 without reloading · `data-view` changes from `desktop` to `phone`.
- [ ] AC-01.3 · S2, touch, resize to S4 without reloading · `data-view` stays `phone` (Proposed, D52).

**Desktop view**
- [ ] AC-01.4 · S6–S12, S14 · `top-bar`'s top edge is at 0.
- [ ] AC-01.5 · S9, mouse · every `icon` sits in the left 25% of the viewport.
- [ ] AC-01.6 · S9, mouse, load `/resume/` · `window` width is 60% of the viewport width, ±2px.
- [ ] AC-01.7 · S9, mouse, load `/resume/` · `window` is horizontally centred, ±2px.
- [ ] AC-01.8 · S9, mouse, load `/resume/` · `window` top edge is 24px below `top-bar`'s bottom edge, ±2px.
- [ ] AC-01.9 · S9, mouse, load `/resume/` · `window` bottom edge is 24px above the viewport bottom, ±2px.
- [ ] AC-01.10 · S8, S12, S14, load `/resume/` · the `window` bounding box is fully inside the viewport.

**Phone view**
- [ ] AC-01.11 · S2, touch, load `/resume/` · `window` width equals the viewport width.
- [ ] AC-01.12 · S2, touch, load `/resume/` · `window` bottom edge equals `window.innerHeight`, ±1px.
- [ ] AC-01.13 · S2, touch · the first row of `icons` holds 4 icons.
- [ ] AC-01.14 · S5, touch · the first row of `icons` holds 6 icons (all of them; the grid rearranges, it doesn't stretch).
- [ ] AC-01.15 · S2, touch · the viewport meta tag contains `viewport-fit=cover`.

**View change with a window open (D62)**
- [ ] AC-01.16 · S9, mouse, load `/resume/`, resize to S13 · `window` is visible.
- [ ] AC-01.17 · S9, mouse, load `/resume/`, resize to S13 · the address is `/resume/`.

**Everywhere**
- [ ] AC-01.18 · S9, mouse · the viewport meta tag does not contain `user-scalable=no` or `maximum-scale` (D26).
- [ ] AC-01.19 · All sizes · `document.documentElement.scrollWidth <= clientWidth` (D74).
- [ ] AC-01.20 · S9, mouse, open and close a window, then reload · `localStorage`, `sessionStorage` and cookies are empty (D11).

## Related

- `decisions.md`: D11, D26, D51–D55, D59, D62, D74, D75.
- `03-app-model.md`: which icons and windows exist.
- `04-app-behaviour.md`: opening, closing, addresses and Back.
- `05-design-system.md`: colours, type, icon size, focus rings.

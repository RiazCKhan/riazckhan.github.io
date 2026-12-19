# 01 · Viewports & views

Status: Built (every AC ticked passes in CI), rewritten 2026-12-15 for the desktop style (D51); desktop view built in section 3, phone view in section 4 · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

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

- Top bar, icon grid and windows that fill the space below the top bar: D55.
- Dynamic viewport height, `viewport-fit=cover` and safe areas: D74.
- While a window is open, the icons behind it can't be reached with Tab or by screen readers (D77).

**How it is built** (so the phone view works before any script runs, and survives the router):
- The layout switches with a CSS media query, `(width < 768px), (height < 500px)` (D52). Nothing in the layout reads `data-view`. The query is written in four places, which must change together: `Base.astro` (the `data-view` script), `Desktop.astro`, `Icons.astro` and `Window.astro`.
- `data-view` on `<html>` mirrors the same query for tests and scripts. It is set three ways, because the router replaces `<html>`'s attributes on every swap: by a small inline script in `<head>` before the first paint, on the incoming page in the router's before-swap step, and by a listener when the query's result changes.
- The icon grid replaces the desktop's icon column: normal (horizontal) writing, rows of 88px cells, centred, with 16px side padding (`--icon-area-pad`), rows `--icon-cell-height` tall, and it scrolls vertically if the icons don't fit (D59).
- The window is placed over the icon grid (not beside it), from the top bar's bottom edge to the viewport's bottom edge, full width, with square corners, no outline and no shadow. Its desktop width, margin and gaps don't apply.
- Safe areas are **padding inside** the top bar, the title bar and the window body (`--safe-*`), never margins, so the window still spans the full width and height. The top bar grows by the top safe area: its height is `--top-bar-height` plus `--safe-top`.
- While a window is open, the icon grid is hidden (`visibility: hidden`, chosen in CSS with `:has()`, so it needs no script and follows the view live, D62). Hidden elements leave the Tab order and the accessibility tree (D77). It hides only after the window's opening animation (`--motion-window`, D68), so the wallpaper never shows through, and shows again at once when the window closes.
- The space below the top bar is set with fixed positioning to the viewport's edges, which follows the visible height the same way dvh does (D74).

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

Run in Riaz's iOS Simulator before go-live and briefly again after it (D82, `08`).

- **MC-01.1:** real iPhone in Safari: scroll a long window so the address bar collapses and expands → nothing cut off.
- **MC-01.2:** real iPhone: turn it to landscape and back with a window open → the same window is still open.
- **MC-01.3:** real iPhone with a notch or Dynamic Island: the top bar's text is not hidden behind it (D74). Playwright resolves safe-area insets to 0, so AC-01.23 checks the wiring and this checks the real result.
- **MC-01.4:** real iPhone: a window's bottom content is not hidden behind the home indicator, and in landscape nothing is hidden behind the notch at the sides (D74).
- **MC-01.5:** real iPhone: pinch zoom works (D26).

## Acceptance checks

Selectors: the page root (`<html>`) carries `data-view="desktop|phone"`. Elements use `data-testid`: `top-bar`, `desktop`, `icons`, `window`, `window-title`, `window-close`, `window-body` (the window's scrolling content area).

Each check names its sizes; the input is the one the matrix gives each size. Icon clicks, keyboard, addresses and Back are checked in `04`.

Checks wait for the window's 150ms animation to finish before measuring it. Resizes don't reload the page; checks that say "without reloading" also prove it by marking the page first.

**View**
- [x] AC-01.1 · All sizes · `data-view` equals the matrix's expected view.
- [x] AC-01.2 · S9, mouse, resize to S13 without reloading · `data-view` changes from `desktop` to `phone`.
- [x] AC-01.3 · S2, touch, resize to S4 without reloading · `data-view` stays `phone`.
- [x] AC-01.4 · S17, mouse, resize to S16 without reloading · `data-view` changes from `desktop` to `phone`.
- [x] AC-01.5 · S16, mouse, resize to S17 without reloading · `data-view` changes from `phone` to `desktop`.
- [x] AC-01.40 · S13, load `/`, close, click the Resume icon · `data-view` is still `phone` after the router's swap.
- [x] AC-01.41 · S9, load `/`, click the Resume icon, resize to S13 · `data-view` changes to `phone` (the listener survives the swap).

**Desktop view** · the window checks load `/resume/`
- [x] AC-01.6 · S6–S12, S14, S17 · `top-bar`'s top edge is at 0.
- [x] AC-01.7 · S8, S9, S12, S14 · `window` width is 60% of the viewport width, ±2px.
- [x] AC-01.8 · S9 · `window` is horizontally centred, ±2px (one column of icons leaves room to centre).
- [x] AC-01.31 · S9 · every `icon` sits in the left 25% of the viewport (one column at laptop size).
- [x] AC-01.30 · S8, S9, S12, S14 · `window`'s left edge is at least 24px right of the rightmost `icon`'s right edge (D54: never covers icons).
- [x] AC-01.9 · S8, S9, S12, S14 · `window` top edge is 24px below `top-bar`'s bottom edge, ±2px.
- [x] AC-01.10 · S8, S9, S12, S14 · `window` bottom edge is 24px above the viewport bottom, ±2px.
- [x] AC-01.11 · S7, touch, tap the Resume icon · `window` is visible (touch works in the desktop view).

**Phone view** · the window checks load `/resume/`
- [x] AC-01.12 · S1–S5, S13, S15, S16, S18 · `window` width equals the viewport width and its left edge is 0.
- [x] AC-01.32 · S2 · `window`'s top edge equals `top-bar`'s bottom edge, ±1px.
- [x] AC-01.13 · S2 · `window` bottom edge equals the browser's inner height (`innerHeight`), ±1px. (Playwright has no browser toolbars, so the real dvh behaviour is MC-01.1.)
Icon-grid checks load `/`, close the About window, then measure. "First row" means the icons whose top edge equals the first icon's.

- [x] AC-01.14 · S1 · the first row of `icons` holds 3 icons (D55: 88px cells, 16px side padding).
- [x] AC-01.15 · S2 · the first row of `icons` holds 4 icons.
- [x] AC-01.16 · S5 · the first row of `icons` holds 6 icons (all of them; the grid rearranges, it doesn't stretch).
- [x] AC-01.17 · S4 · the first row of `icons` holds 6 icons.
- [x] AC-01.33 · S18 · the first row of `icons` holds 4 icons.
- [x] AC-01.34 · S2 · neighbouring icons in the first row are 88px apart (±1), so the grid doesn't stretch.
- [x] AC-01.35 · many-icons build, S1 · `icons` overflows and is a scroll box (computed `overflow-y` is `auto` or `scroll`), and the last `icon` can be scrolled into view inside it.

**Icons behind a phone window (D77)**
- [x] AC-01.36 · S2, load `/resume/` · calling `focus()` on each `icon` leaves it without focus (they can't be reached with Tab). Checked by script, because WebKit's phone emulation never moves Tab to links, so a Tab check would pass without proving anything.
- [x] AC-01.37 · S2, load `/resume/` · `icons` is not in the accessibility tree (Playwright's `getByRole`).
- [x] AC-01.38 · S2, load `/resume/`, close the window · calling `focus()` on each `icon` gives it focus.
- [x] AC-01.42 · S2, load `/`, close, tap the Resume icon · at the moment the window arrives, `icons` is still visible (it hides after the opening); once Resume is open, `icons` is not in the accessibility tree.
- [x] AC-01.39 · S9, load `/resume/`, resize to S13 · `icons` is not in the accessibility tree; resize back to S9 · it is.

**View change with a window open (D62)**
- [x] AC-01.18 · S9, mouse, resize to S13 · `window` is visible.
- [x] AC-01.19 · S9, mouse, resize to S13 · the address is `/resume/`.
- [x] AC-01.20 · S13, mouse, resize to S9 · `window` is visible.

**Phone screens (D74) and zoom (D26)**
- [x] AC-01.21 · S2 · the viewport meta tag contains `width=device-width`.
- [x] AC-01.22 · S2 · the viewport meta tag contains `viewport-fit=cover`.
- [x] AC-01.23 · S2, with `--safe-top` set to 47px on `<html>` in the test · `top-bar-name`'s top edge is at least 47px from the top of the viewport. (The CSS reads every safe-area inset through `--safe-top`, `--safe-right`, `--safe-bottom` and `--safe-left`, which default to `env(safe-area-inset-*)`.)
- [x] AC-01.24 · S9 · the viewport meta tag does not contain `user-scalable=no` or `maximum-scale`.
- [x] AC-01.25 · S2 · `body`'s computed `touch-action` is `auto` and `overscroll-behavior` is `auto`.
- [x] AC-01.26 · All sizes (S1–S18), on `/` and on `/resume/` · `document.documentElement.scrollWidth <= clientWidth`.
- [x] AC-01.27 · All sizes (S1–S18) · `html` and `body` computed `overflow-x` are not `hidden` (so AC-01.26 can't be passed by hiding overflow).
- [x] AC-01.28 · S1, load the newest post (test content, `03`, which includes a long unbroken address, a code block and a table) · every rendered element inside `window` has a right edge at most the viewport width. Not counted: elements that aren't displayed, and the contents of a code block or table, which scroll sideways inside their own box. Also, `window-body` doesn't scroll sideways (`scrollWidth <= clientWidth`).

**Nothing remembered (D11)**
- [x] AC-01.29 · S9, open and close a window, then reload · `localStorage` and cookies are empty, and `sessionStorage` holds only the router's keys (starting `astro:`), as D11 allows.

## How each check was proven to fail (P6)

Section 4. Each change was made alone, the matching checks run in Chromium and WebKit, then the change undone. Every one failed as it should. Desktop-view checks are proven in `04`, except these, proven in section 4 by the council's audit:

| Check | Broken by |
| --- | --- |
| AC-01.8 | Moving the window 20px right of centre |
| AC-01.11 | Blocking taps on icons for touch screens |
| AC-01.18, .20 | Closing the window when the view changes |
| AC-01.19 | Changing the address to `/` when the view changes |

Section 4's own checks:

| Check | Broken by |
| --- | --- |
| AC-01.1 | Always writing `desktop` to `data-view` |
| AC-01.40 | Not setting `data-view` on the incoming page |
| AC-01.41 | Setting `data-view` only once, with no listener for view changes |
| AC-01.42 | Hiding the icons with a delayed transition (hides at once after a router swap); never hiding them |
| AC-01.2, .4, .5 | Removing the listener for view changes |
| AC-01.3 | Choosing the view by width only (S4, a phone in landscape, turns desktop). This first passed while broken: the check read the view before the page had reacted to the resize; it now waits for the new size and two frames |
| AC-01.12 | A 90%-wide phone window |
| AC-01.13, .32 | 6px of padding below or above the phone window |
| AC-01.14 | 80px cells |
| AC-01.15, .33 | 100px cells |
| AC-01.16, .17 | 140px cells |
| AC-01.34 | Spreading the cells across the row |
| AC-01.35 | An icon grid that can't be scrolled (`overflow: hidden`) |
| AC-01.36, .37, .39 | Leaving the icons visible behind the window |
| AC-01.38 | Hiding the icons whether a window is open or not |
| AC-01.23 | Dropping the top safe area from the top bar |
| AC-01.25 | `touch-action: none` on `body` |
| AC-01.26 | A 2000px-wide element in the page |
| AC-01.27 | `overflow-x: hidden` on `body` |
| AC-01.28 | Removing the table scroll box; removing `overflow-wrap`; a code block that doesn't scroll |

The 03 and 04 checks at S2, and AC-05.10/.11, are proven in `04`.

## Related

- `decisions.md`: D9, D11, D26, D51–D55, D59, D62, D74, D75, D77.
- `03-app-model.md`: which icons and windows exist.
- `04-app-behaviour.md`: opening, closing, addresses and Back.
- `05-design-system.md`: colours, type, icon size, focus rings.

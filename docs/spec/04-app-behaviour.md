# 04 · App behaviour

Status: Built (every AC ticked passes in CI) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Built in section 3 (desktop view); the phone view (section 4) uses the same behaviour, plus D77

## Summary

How windows open and close, how addresses and Back work, keyboard use, and the Not found window. Every address is a real page built ahead of time (D56, D69), so every window works when loaded directly or shared. Astro's client router swaps windows without reloading, keeping the top bar and icons in place.

## Pages

| Address | Window | Window title (D75) | Browser tab title |
| --- | --- | --- | --- |
| `/` | About (D65) | About | Riaz Khan |
| `/resume/` | Resume (D40) | Resume | Resume · Riaz Khan |
| `/blog/` | Blog post list (D58) | Blog | Blog · Riaz Khan |
| `/blog/<post-id>/` | A post (D39) | The post's title | The post's title · Riaz Khan |
| `/projects/<project-id>/` | A project (D38) | The project's name | The project's name · Riaz Khan |
| Any other | Not found (D64) | Not found | Not found · Riaz Khan |

The bare desktop has the tab title "Riaz Khan". Every page has the same top bar and icons (D42, D57).

## Opening

- An icon is a link to its app's address (it works with JavaScript off). Clicking it, or tapping it, opens that window through the router and adds a history entry (D56).
- Clicking the icon of the window that is already open adds no history entry; focus moves to the window (D76).
- Clicking About on the bare desktop opens About and adds a history entry, even though both are at `/` (D56).
- Cmd-, Ctrl- or Shift-clicking an icon is left to the browser (new tab or window).
- A post opens from a `post-link` in the Blog window; the post window has an "All posts" link back to `/blog/` (D75).

## Closing

- The close icon and the Esc key close the window (D21). The router moves to `/` with the closed mark (`06`), showing the bare desktop and adding a history entry (D56).
- Esc with no window open does nothing.
- Back from the bare desktop returns to the window that was closed; reloading the bare desktop shows About (D56).

## Back and Forward

- Back and Forward move between history entries through the router, without reloading the page (D56).
- Back after following a project's launch button returns to that project's window (D61).
- Loading an address directly and then pressing Back leaves the site. That is normal browser behaviour.

## Keyboard (D76)

- The top bar's name is plain text and not focusable. Tab moves through the icons in order (D57), then into the window. In the phone view the open window covers the icons, so Tab moves only through the window (D77).
- Enter opens a focused icon (links do this natively). Space also opens it: icons have a small Space key handler, because links ignore Space.
- Whenever a window opens by moving inside the site (an icon, a link in a window, Back or Forward), focus moves to its title (`window-title`, which can take focus but is not in the Tab order). A direct load leaves focus where the browser puts it.
- When a window closes, focus goes to the icon of the app the window belonged to: the Blog icon for a post or the post list, the project's icon for a project, About's icon for About. For the Not found window, and after Back or Forward to the bare desktop, focus goes to the first icon.
- Holding Space down opens the icon once, not repeatedly.

## The window

- The window is a non-modal dialog: `role="dialog"`, `aria-modal="false"`, labelled by its title. There is no focus trap, because the icons stay usable (D54). In the phone view the icons are hidden while it is open (D77), which keeps focus out of them without a trap.
- Size and position: D54, including moving right of wrapped icons and narrowing when needed (`01`).
- Content scrolls inside the window; the page itself never scrolls (D59, D74).

## Not found (D64)

- GitHub Pages serves `404.html` for any unknown address. It shows the desktop with the Not found window, which has a link to `/` (`not-found-home-link`).
- Closing it shows the bare desktop at `/`.

## Selectors

From `01` and `03`, plus: `top-bar-name`, `title-bar`, `not-found-home-link`. Each `icon` has `data-app` (`03`) and, for projects, `data-id` (the project's ID).

## Test builds used here

| Build | Port | Made from |
| --- | --- | --- |
| Default test build | 4401 | `tests/fixtures/content/default` |
| Zero-posts build | 4402 | Default without posts, and without the resume's LinkedIn and email (`07`) |
| Many-icons build | 4403 | Default plus 12 more projects, one with a long name ("A project name long enough to need two lines and then some") |

The zero-posts and many-icons content is generated from the default content before each test run (`scripts/make-fixtures.mjs`), so the three can't drift apart.

## Acceptance checks

Sizes from the test matrix in `01`. Unless a check says otherwise it runs on the default test build at S9 with a mouse.

**Opening and closing**
- [x] AC-04.1 · load `/`, click the Resume icon · the address is `/resume/`.
- [x] AC-04.2 · load `/`, click the Resume icon · `window-title` reads "Resume".
- [x] AC-04.3 · load `/`, mark `top-bar` in the page, click the Resume icon · `top-bar` still carries the mark (no reload).
- [x] AC-04.4 · load `/resume/`, click `window-close` · the address is `/`.
- [x] AC-04.5 · load `/resume/`, click `window-close` · `window` is absent.
- [x] AC-04.6 · load `/resume/`, press Esc · `window` is absent.
- [x] AC-04.7 · load `/resume/`, close it, press Esc · `history.length` is unchanged by the Esc.
- [x] AC-04.8 · load `/`, click the Resume icon, click the Resume icon again · `history.length` is unchanged by the second click.
- [x] AC-04.9 · load `/blog/`, click the first `post-link` · the address is `/blog/newest-post/`.
- [x] AC-04.42 · load `/resume/`, close, click the About icon, press Back · `window` is absent.
- [x] AC-04.43 · load `/resume/`, close, click the About icon, press Back, then Forward · `window-title` reads "About".
- [x] AC-04.57 · load `/`, close, click the Resume icon, press Back · `window` is absent (closing About at `/` adds its own closed entry).

**Back and Forward (D56)**
- [x] AC-04.10 · load `/`, click the Resume icon, press Back · `window-title` reads "About".
- [x] AC-04.11 · load `/`, click the Resume icon, close, press Back · `window-title` reads "Resume".
- [x] AC-04.12 · load `/`, click the Resume icon, close, Back, Forward · `window` is absent.
- [x] AC-04.13 · load `/`, click the Resume icon, close, reload · `window-title` reads "About".
- [x] AC-04.14 · load `/`, mark `top-bar`, click the Resume icon, press Back · `top-bar` still carries the mark.

**Coming back from a live project (D61)**
- [x] AC-04.15 · the Atlas launch address answers with a stand-in page · load `/projects/atlas/`, click `launch-button`, press Back · `window-title` reads "Atlas".

**Direct loads and titles (D56, D75)**
- [x] AC-04.16 · load `/projects/moss-garden/` · `window-title` reads "Moss".
- [x] AC-04.17 · load `/blog/newest-post/` · `window-title` reads "Newest post with a long title that needs to wrap".
- [x] AC-04.18 · load `/` · `window-title` reads "About".
- [x] AC-04.19 · load `/blog/` · `window-title` reads "Blog".
- [x] AC-04.20 · load `/resume/` · the browser tab title is "Resume · Riaz Khan".
- [x] AC-04.21 · load `/` · the browser tab title is "Riaz Khan".

**Not found (D64)**
- [x] AC-04.22 · load `/no-such-address/` · the response status is 404.
- [x] AC-04.23 · load `/no-such-address/` · `window-title` reads "Not found".
- [x] AC-04.24 · load `/no-such-address/` · `not-found-home-link` links to `/`.
- [x] AC-04.25 · load `/no-such-address/` · `icons` holds 6 `icon` elements.

**Icons never covered (D54)**
- [x] AC-04.26 · S12 and S14, load `/resume/` · every `icon` can be clicked (Playwright's trial click finds nothing covering it).
- [x] AC-04.44 · S9, load `/resume/`, resize to S12 · every `icon`'s right edge is inside `icons` (none cut off).
- [x] AC-04.45 · S9, load `/resume/`, resize to S12 · `window`'s left edge is at least 24px right of the rightmost `icon`.
- [x] AC-04.27 · many-icons build, S12, load `/resume/` · `window`'s left edge is at least 24px right of the rightmost `icon`.
- [x] AC-04.28 · many-icons build, S12, load `/resume/` · `window`'s right edge is at least 24px inside the viewport.
- [x] AC-04.29 · many-icons build, S12 · the `icon` elements sit in more than one column (more than one distinct left edge).

**Zero posts (D58)**
- [x] AC-04.30 · zero-posts build, load `/blog/` · `window` contains the text "No posts yet."

**Keyboard (D76)**
- [x] AC-04.31 · load `/`, press Tab · the first `icon` has focus.
- [x] AC-04.32 · focus the Resume icon, press Enter · `window-title` reads "Resume".
- [x] AC-04.33 · focus the Resume icon, press Enter · `window-title` has focus.
- [x] AC-04.34 · focus the Resume icon, press Space · `window-title` reads "Resume".
- [x] AC-04.35 · focus the Resume icon, press Enter, then Esc · the Resume icon has focus.
- [x] AC-04.36 · load `/blog/newest-post/`, press Esc · the Blog icon has focus.
- [x] AC-04.37 · load `/no-such-address/`, press Esc · the first `icon` has focus.
- [x] AC-04.46 · load `/blog/`, click the first `post-link` · `window-title` has focus.
- [x] AC-04.47 · load `/`, click the Resume icon, press Back · `window-title` has focus.
- [x] AC-04.48 · load `/no-such-address/`, close, press Back · `window-title` reads "Not found".

**The window as a dialog**
- [x] AC-04.38 · load `/resume/` · `window` has `role="dialog"`.
- [x] AC-04.39 · load `/resume/` · `window` has `aria-modal="false"`.
- [x] AC-04.40 · load `/resume/` · `window`'s `aria-labelledby` names the id of `window-title`.

**Speed budget (D71)**
- [x] AC-04.41 · every page of the default test build, including the Not found page · the JavaScript it loads, gzip-compressed, adds up to at most 80 KB.

**Touch in the desktop view**
- [x] AC-04.49 · S6, touch, load `/blog/`, tap the Resume icon · `window-title` reads "Resume".

**Phone view (section 4)** · S2, touch. Loading `/` opens About over the icons, so checks that tap an icon first load `/` and close the window (`03`).
- [x] AC-04.50 · load `/`, close, tap the Resume icon · the address is `/resume/` and `window-title` reads "Resume".
- [x] AC-04.51 · load `/`, mark `top-bar`, close, tap the Resume icon · `top-bar` still carries the mark (no reload).
- [x] AC-04.52 · load `/resume/`, tap `window-close` · the address is `/` and `window` is absent.
- [x] AC-04.53 · load `/`, close, tap the Resume icon, press Back · `window` is absent; press Forward · `window-title` reads "Resume".
- [x] AC-04.54 · load `/resume/`, press Esc · the Resume icon has focus (the icons are usable again the moment the window closes, D77).
- [x] AC-04.55 · load `/blog/`, tap the first `post-link`, then tap `all-posts-link` · `window-title` reads "Blog".
- [x] AC-04.56 · load `/no-such-address/` · `window-title` reads "Not found", `window` fills the width of the viewport, and `icons` is not in the accessibility tree (D77).

**Manual checks**
- [ ] MC-04.1 · Riaz uses the site with only the keyboard on a Mac (Safari and Chrome): every icon and window can be reached, opened and closed.
- [ ] MC-04.2 · Riaz uses the site with VoiceOver: icons are announced by their labels, the window by its title.

## How each check was proven to fail (P6)

Each change was made alone, the matching check run in Chromium (from section 4, in Chromium and WebKit), then the change undone. Every one failed as it should.

| Check | Broken by |
| --- | --- |
| AC-04.3, .14 | Removing `transition:persist` from the top bar |
| AC-04.5 | Closing without the closed mark |
| AC-04.6 | Removing the Esc handler |
| AC-04.8 | Pushing a history entry when the open window's icon is clicked |
| AC-04.12 | Ignoring the closed mark on Back/Forward |
| AC-04.20 | Changing the tab title separator |
| AC-04.23, .24 | Renaming the Not found title; changing its link |
| AC-04.28 | Letting the window ignore its right gap |
| AC-04.29 | Laying icons out in rows instead of columns |
| AC-04.30 | Changing the "No posts yet." text |
| AC-04.31 | Taking the first icon out of the Tab order |
| AC-04.33, .34, .35 | Removing the focus move, the Space handler, the focus return |
| AC-04.36 | Marking a post window as About's |
| AC-04.38, .39, .40 | Removing `role`, setting `aria-modal="true"`, breaking `aria-labelledby` |
| AC-04.41 | Adding 160 KB of random JavaScript |
| AC-03.3, .9 | Reversing project order; reversing post order |
| AC-03.6 | Always showing the Blog icon |
| AC-03.10 | Formatting dates through `Date` (shows the day before in Los Angeles) |
| AC-03.22, .23 | Opening the launch link in a new tab; swapping the launch labels |
| AC-03.39 | Adding a `tel:` link to the resume |
| AC-03.44 | Building project addresses from the name instead of the ID |
| AC-01.6 | Moving the top bar down 6px |
| AC-01.7 | Making the window 70% wide |
| AC-01.9, .10 | Changing the window's top or bottom gap |
| AC-01.29 | Writing to local storage |
| AC-01.30 | Removing the rule that moves the window right of the icons |
| AC-04.22 | Adding a real page at `/no-such-address/` (answers 200) |
| AC-04.7 | Making Esc on the bare desktop add a history entry |
| AC-04.42, .43 | Not adding the history entry for About from the bare desktop (both fail) |
| AC-04.44, .45 | The earlier column-grid icon layout, which Chromium doesn't re-measure on resize |
| AC-04.46, .47 | Not focusing the window title after a move |
| AC-04.48 | Treating every Back/Forward as a close |
| AC-04.49 | Blocking taps on icons for touch screens |
| AC-01.31 | A 300px icon-area padding |
| AC-04.41 (Not found page) | 160 KB of random script on the 404 page only |
| AC-03.7, .15–.19, .32, .34 | Hiding each part (`hidden`) one at a time |
| AC-03.12, .20, .21 | Showing the summary as the name; year + 1; a wrong launch address |
| AC-03.14 | Pointing the icon image at a missing file |
| AC-03.35–.38 | Breaking each resume link's address one at a time |
| AC-03.41, .42 | Pointing "All posts" at `/`; titling Resume "CV" |
| AC-03.4 (S2) | Swapping the About and Resume icons |
| AC-03.11, AC-04.50, .51 (S2) | Letting the empty window area catch taps on the icons |
| AC-04.53, .57 | Closing About at `/` without its own history entry |
| AC-04.54, AC-01.38 | Hiding the icons whether a window is open or not |
| AC-04.56, AC-01.12 | A 90%-wide phone window; AC-04.56 also by leaving the icons visible behind the window |
| AC-05.10 | 40px-tall icons |
| AC-05.11 | A 40px close button |
| AC-03.5 (S2) | Reversing project order |
| AC-03.29 (S2) | A wrong launch address |
| AC-03.33, .40 (S2) | Hiding the post title; hiding the resume content |
| AC-04.52 | Closing without the closed mark |
| AC-04.55 | Pointing "All posts" at `/` |
| AC-04.10, .11 | Reversing the closed-mark test on Back/Forward |
| AC-04.13 | Removing the window on load when the history entry is marked closed |
| AC-04.15 | Opening the live project with `location.replace` (no history entry) |
| AC-04.26, .27 | Moving the window 400px left over the icons |
| AC-04.37 | Focusing the second icon instead of the first |
| AC-03.1, AC-04.25 | Leaving out the last project icon |
| AC-03.2 | Swapping the About and Resume icons |
| AC-03.8 | Listing only two posts |
| AC-03.13, AC-04.16 | Window titles in capitals |
| AC-03.24, .25 | A wrong website launch address; "Visit site" as the label |
| AC-03.26, .27, .28 | Giving Moss a source link; a screenshot; a year (one at a time) |
| AC-03.30, AC-04.17 | Showing the post's ID as its title; as its window title |
| AC-03.31 | Showing the raw date (`2026-11-01`) |
| AC-04.1 | Pointing the Resume icon at `/resume/?from=icon` |
| AC-04.2 | Titling Resume "CV" |
| AC-04.4 | Closing to `/?closed` |
| AC-04.9 | Oldest post first |
| AC-04.18, .19 | Titling About "Home"; titling Blog "Posts" |
| AC-04.21 | Tab title "Home" on `/` |
| AC-04.32 | Ignoring Enter on icons |

## Related

- `decisions.md`: D21, D38–D42, D54, D56–D61, D64, D65, D69, D71, D74–D77.
- `01-viewports.md`: sizes, window position checks.
- `03-app-model.md`: window contents and their checks.
- `06-tech-stack.md`: the router and the closed mark.
- `07-content.md`: the zero-posts build's resume.

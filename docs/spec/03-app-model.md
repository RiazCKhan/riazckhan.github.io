# 03 · App Model

Status: Draft, revised after council review · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Depends on `04` (not yet written) for opening and closing apps and the Blog folder.

## Summary

An app is anything that opens in an app window or app page: a project, a post or the Resume app. Projects sit on the grid, the dock holds the Resume app and the Blog folder, and the Blog folder holds the posts (D28).

Apps open in the app window in framed mode, or as an app page in full-screen mode (D20, D22, D27, D36). The Blog folder is not an app: it opens its folder panel instead.

This file says which apps exist, where their icons sit and what each one shows. How apps and the Blog folder open and close is in `04`.

## The apps

| App | Its icon sits in | Rules |
| --- | --- | --- |
| Project | Grid | D35, D36, D38 |
| Post | Blog folder | D27, D39 |
| Resume app | Dock | D40 |

## Where apps sit

- What the grid, dock and Blog folder hold: D28.
- The order of projects and of posts: D41. Posts with the same date: D43.
- Same apps on the drawn iPhone, in the full-screen layout, and (iPad add-on) on the drawn iPad: D42.
- Which dock icon comes first: to decide (O14).
- Zero posts: to decide (O15). More icons than fit: to decide (O16). An open Blog folder when the device is unlocked (add-on), switched (iPad add-on) or changes mode: to decide (O17).
- Rotation mode (add-on, D45): D16. The Blog folder is part of the home screen.

## What each app shows

How the parts are arranged and styled is in `05`.

- **Project:** D38. The launch button names where it goes: D44.
- **Post:** D39. How the date is written: to decide (O22).
- **Resume app:** D40. Its icon: to decide (O21).

## Launching a project and getting back

- Launching: D36. Getting back: D37. What the visitor sees on coming back: to decide (O13).
- Not testable by this site's automated checks, because they happen outside it: the return link (D37), and the iPhone's own way back from the App Store app.

## Not covered here

- Opening and closing the app window, app page and Blog folder, the Back button, and keyboard access: `04`.
- Looks, including icon labels too long to fit: `05`.
- How content is stored, and keeping the resume content and its PDF in step: `06`.

## Acceptance checks

### How to read these checks

- Each check reads: ID · screen size and input · starting steps · one expected result.
- Sizes come from the test matrix in `01`:

| Size | Viewport | Input | Mode |
| --- | --- | --- | --- |
| M12 | 1280 × 800 | Mouse | Framed |
| M16 | 800 × 500 | Mouse | Full-screen (small desktop window) |
| M2 | 390 × 844 | Touch | Full-screen (phone) |
| M5 | 600 × 960 | Touch | Full-screen (small tablet) |
| M8 | 820 × 1180 | Touch | Full-screen (tablet) |

- Elements are found by their `data-testid`: a marker in the page's code that only tests use. `grid` and `dock` sit inside `home-screen` (from `01`).
- **Visible** means on screen and not hidden. **Absent** means not in the page at all. **Links to** means the element's link address (`href`) is exactly the value given; the check does not follow the link.
- An **icon label** means the icon's full text, even when the screen shows it cut off.
- **Open** an icon by clicking it with a mouse, or tapping it on touch sizes. To open a post, open `blog-folder`, then the post's `post-icon`. Opening is only a starting step here; whether opening works correctly is tested in `04`.
- Each optional project part's `data-testid` wraps both the part and its heading, so when the part is absent, no empty heading is left behind.

### Test content

Projects, in Riaz's chosen order. The order is deliberately not alphabetical and not by year.

| Position | Name | Launches to | Launch address | Optional parts |
| --- | --- | --- | --- | --- |
| 1 | Zephyr | App Store page | `https://apps.apple.com/app/id0000000001` | All three; year 2024 |
| 2 | Atlas | Website | `https://atlas.example.com/` | All three; year 2026 |
| 3 | Moss | Website | `https://moss.example.com/` | None |

Posts, stored in this order, which is deliberately not by date:

| Title | Date |
| --- | --- |
| Middle post | 2026-06-01 |
| Oldest post | 2026-01-01 |
| Newest post with a title too long for an icon | 2026-11-01 |

Newest first, the posts read: Newest post with a title too long for an icon, Middle post, Oldest post.

### Selectors

`home-screen`, `grid`, `dock`, `project-icon`, `resume-app`, `blog-folder`, `folder-panel`, `post-icon`, `app-window`, `app-page`, `project-name`, `project-icon-image`, `project-summary`, `project-writeup`, `project-tools`, `project-source-link`, `project-screenshots`, `project-year`, `launch-button`, `post-title`, `post-date`, `post-text`, `resume-content`, `resume-pdf`, `resume-link-github`, `resume-link-linkedin`, `resume-link-email`, `device-switcher` (iPad add-on). Every `post-icon` carries a `data-icon` attribute naming its image.

### Home screen

- [ ] AC-03.1 · M12, mouse · on load · `grid` contains 3 icons in total.
- [ ] AC-03.2 · M12, mouse · on load · all 3 icons in `grid` are `project-icon`.
- [ ] AC-03.3 · M12, mouse · on load · the `project-icon` icon labels read, in order: Zephyr, Atlas, Moss.
- [ ] AC-03.4 · M12, mouse · on load · `dock` contains exactly 2 icons.
- [ ] AC-03.5 · M12, mouse · on load · `dock` contains `resume-app`. Dock order is deliberately untested (O14).
- [ ] AC-03.6 · M12, mouse · on load · `dock` contains `blog-folder`.
- [ ] AC-03.7 · M12, mouse · on load · the page contains exactly 1 `resume-app`.
- [ ] AC-03.8 · M12, mouse · on load · the page contains exactly 1 `blog-folder`.
- [ ] AC-03.9 · M2, touch · on load · `dock` contains exactly 2 icons.
- [ ] AC-03.10 · M2, touch · on load · `dock` contains `resume-app`.
- [ ] AC-03.11 · M2, touch · on load · `dock` contains `blog-folder`.
- [ ] AC-03.12 · M16, mouse · on load · the `project-icon` icon labels read, in order: Zephyr, Atlas, Moss.

### Blog folder

- [ ] AC-03.13 · M12, mouse · open `blog-folder` · `folder-panel` contains 3 `post-icon` elements.
- [ ] AC-03.14 · M12, mouse · open `blog-folder` · the `post-icon` icon labels read, in order: Newest post with a title too long for an icon, Middle post, Oldest post.
- [ ] AC-03.15 · M12, mouse · open `blog-folder` · every `post-icon` has the same `data-icon` value.
- [ ] AC-03.16 · M2, touch · open `blog-folder` · `folder-panel` contains 3 `post-icon` elements.

### iPad add-on (D47)

*Not in the first release. Run these checks once the iPad add-on is built.*

- [ ] AC-03.17 · M12, mouse · select iPad in `device-switcher` · the `project-icon` icon labels read, in order: Zephyr, Atlas, Moss.
- [ ] AC-03.18 · M12, mouse · select iPad in `device-switcher` · `dock` contains exactly 2 icons.
- [ ] AC-03.19 · M12, mouse · select iPad in `device-switcher` · `dock` contains `resume-app`.
- [ ] AC-03.20 · M12, mouse · select iPad in `device-switcher` · `dock` contains `blog-folder`.

### Tablets (one full-screen layout, D2)

- [ ] AC-03.21 · M8, touch · on load · the `project-icon` icon labels read, in order: Zephyr, Atlas, Moss.
- [ ] AC-03.22 · M5, touch · on load · the `project-icon` icon labels read, in order: Zephyr, Atlas, Moss.
- [ ] AC-03.23 · M8, touch · open `blog-folder` · the `post-icon` icon labels read, in order: Newest post with a title too long for an icon, Middle post, Oldest post.

### Project

- [ ] AC-03.24 · M12, mouse · open Zephyr · `project-name` inside `app-window` reads "Zephyr".
- [ ] AC-03.25 · M12, mouse · open Zephyr · `project-icon-image` is visible inside `app-window`.
- [ ] AC-03.26 · M12, mouse · open Zephyr · `project-summary` is visible inside `app-window`.
- [ ] AC-03.27 · M12, mouse · open Zephyr · `project-writeup` is visible inside `app-window`.
- [ ] AC-03.28 · M12, mouse · open Zephyr · `project-tools` is visible inside `app-window`.
- [ ] AC-03.29 · M12, mouse · open Zephyr · `project-source-link` is visible inside `app-window`.
- [ ] AC-03.30 · M12, mouse · open Zephyr · `project-screenshots` is visible inside `app-window`.
- [ ] AC-03.31 · M12, mouse · open Zephyr · `project-year` inside `app-window` reads "2024".
- [ ] AC-03.32 · M12, mouse · open Zephyr · `launch-button` links to `https://apps.apple.com/app/id0000000001`.
- [ ] AC-03.33 · M12, mouse · open Zephyr · `launch-button` has no `target` attribute, or `target="_self"` (it opens in the same tab).
- [ ] AC-03.34 · M12, mouse · open Atlas · `launch-button` links to `https://atlas.example.com/`.
- [ ] AC-03.35 · M12, mouse · open Atlas · `launch-button` has no `target` attribute, or `target="_self"`.
- [ ] AC-03.36 · M12, mouse · open Zephyr · `launch-button` reads "View on App Store", ignoring capital letters (casing is decided in `05`).
- [ ] AC-03.37 · M12, mouse · open Atlas · `launch-button` reads "Visit website", ignoring capital letters.
- [ ] AC-03.38 · M12, mouse · open Moss · `project-source-link` is absent.
- [ ] AC-03.39 · M12, mouse · open Moss · `project-screenshots` is absent.
- [ ] AC-03.40 · M12, mouse · open Moss · `project-year` is absent.
- [ ] AC-03.41 · M2, touch · open Zephyr · `project-summary` is visible inside `app-page`.
- [ ] AC-03.42 · M16, mouse · open Zephyr · `project-summary` is visible inside `app-page`.
- [ ] AC-03.43 · M2, touch · open Atlas · `launch-button` links to `https://atlas.example.com/`.

### Post

- [ ] AC-03.44 · M12, mouse · open the newest post · `post-title` inside `app-window` reads "Newest post with a title too long for an icon".
- [ ] AC-03.45 · M12, mouse · open the newest post · `post-date` is visible inside `app-window`.
- [ ] AC-03.46 · M12, mouse · open the newest post · `post-date` contains text.
- [ ] AC-03.47 · M12, mouse · open the newest post · `post-text` is visible.
- [ ] AC-03.48 · M2, touch · open the newest post · `post-title` is visible inside `app-page`.

### Resume app

- [ ] AC-03.49 · M12, mouse · open `resume-app` · `resume-content` is visible inside `app-window`.
- [ ] AC-03.50 · M12, mouse · open `resume-app` · `resume-pdf` links to an address ending in `.pdf`.
- [ ] AC-03.51 · M12, mouse · open `resume-app` · `resume-link-github` links to an address starting with `https://github.com/`.
- [ ] AC-03.52 · M12, mouse · open `resume-app` · `resume-link-linkedin` links to an address starting with `https://www.linkedin.com/`.
- [ ] AC-03.53 · M12, mouse · open `resume-app` · `resume-link-email` links to an address starting with `mailto:`.
- [ ] AC-03.54 · M12, mouse · open `resume-app` · `app-window` contains no `tel:` link.
- [ ] AC-03.55 · M2, touch · open `resume-app` · `resume-content` is visible inside `app-page`.

### Manual checks

- [ ] MC-03.1 · Before each release, Riaz reads the resume content and the PDF and confirms neither shows a phone number or home address (D40).
- [ ] MC-03.2 · On a real iPhone, a project's launch button for an App Store app opens the App Store app.

## Related

- `decisions.md`: D2, D12, D16, D20, D22, D23, D27, D28, D35–D44, D45, D47; open items O1, O9, O13–O17, O20–O22.
- `01-viewports.md`: modes, the full-screen layout, test matrix, `home-screen`.
- `02-3d-devices.md`: rotation mode makes the home screen inert (add-on, D45).
- `04-app-behaviour.md` (to write): opening and closing apps and the Blog folder, Back button, keyboard access.
- `05-design-system.md` (to write): app window, icons, labels, dates.

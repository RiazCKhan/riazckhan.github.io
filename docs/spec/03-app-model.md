# 03 · App Model

Status: Built in sections 3 (desktop view) and 4 (phone view); every AC ticked passes in CI. Rewritten 2026-12-15 for the desktop style (D51) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

## Summary

An app is anything that opens in a window from an icon: About, Resume, Blog or a project. Posts are not apps; they open in a window from the Blog app's post list. This file says which apps exist, the order of their icons, and what each one shows. How windows open and close, and their addresses, are in `04`.

## Apps and posts

| App or post | Icons | Address (D56) | Rules |
| --- | --- | --- | --- |
| About | 1 | `/` | D65 |
| Resume | 1 | `/resume/` | D40 |
| Blog | 1 (hidden with zero posts) | `/blog/` | D58 |
| Post | none (listed in the Blog window) | `/blog/<post-id>/` | D39, D43 |
| Project | 1 per project | `/projects/<project-id>/` | D35–D38, D44 |

- Icon order: D57. Project order and post order: D41.
- The same icons in the same order in both views: D42.
- Too many icons or too much content: D59.
- Permanent IDs: D60. Window titles and the post's "All posts" link: D75.

## What each app shows

How the parts are arranged and styled is in `05`.

- **About:** D65.
- **Resume:** D40.
- **Blog:** the post list (D58), each item showing the post's title and date.
- **Post:** D39.
- **Project:** D38. The launch button names where it goes: D44.

## Launching a project and getting back

- Launching: D36. Getting back: D37, D61.
- Not testable by this site's automated checks, because they happen outside it: the return link (D37), and the iPhone's own way back from the App Store app.

## Acceptance checks

### How to read these checks

- Each check reads: ID · size and input · starting steps · one expected result.
- Sizes come from the test matrix in `01`. Most checks run at **S9** (1280 × 800, mouse, desktop view) and **S2** (390 × 844, touch, phone view).
- Elements are found by their `data-testid`. Every icon is an `icon` with a `data-app` attribute: `about`, `resume`, `blog` or `project`.
- **Visible**, **absent** and **links to**: see the glossary.
- **Open** an icon by clicking it with a mouse, or tapping it on touch sizes. In the phone view the About window at `/` covers the icons, so phone checks load `/`, close the window, then tap. Whether opening works correctly is tested in `04`.

### Test content

The checks run against this fixed test content (Playwright builds the site with it). The placeholder content (D66) is separate.

Projects, in Riaz's chosen order. The order is deliberately not alphabetical and not by year. Moss's ID differs from its name on purpose, to prove addresses use the ID (D60).

| Position | ID | Name | Launches to | Launch address | Optional parts |
| --- | --- | --- | --- | --- | --- |
| 1 | zephyr | Zephyr | App Store page | `https://apps.apple.com/app/id0000000001` | All three; year 2026 |
| 2 | atlas | Atlas | Website | `https://atlas.example.com/` | All three; year 2024 |
| 3 | moss-garden | Moss | Website | `https://moss.example.com/` | None |

Posts. Their file names sort alphabetically as middle, newest, oldest, which is deliberately not by date:

| ID | Title | Date |
| --- | --- | --- |
| middle-post | Middle post | 2026-06-01 |
| oldest-post | Oldest post | 2026-01-15 |
| newest-post | Newest post with a long title that needs to wrap | 2026-11-01 |

The newest post's text includes a long unbroken address (no hyphens, so it can't wrap at them), a code block and a wide table, for AC-01.28. Zephyr's icon is a PNG (so a 2x image is really made, AC-07.7); Zephyr's and Atlas's screenshots have alt text (Atlas: "Atlas home screen", AC-07.6).

A second test build, the **zero-posts build**, has the same projects and no posts, and its resume has no LinkedIn or email (D78; how it is made: `06`). Playwright runs with the time zone `America/Los_Angeles`, so a date read as midnight UTC would show the wrong day.

Newest first, the posts read: Newest post with a long title that needs to wrap, Middle post, Oldest post.

### Selectors

`icons`, `icon` (with `data-app`), `icon-label` (inside each `icon`), `window`, `window-title`, `about-content`, `post-list`, `post-link` (with `post-link-title` and `post-link-date` inside), `project-name`, `project-icon-image`, `project-summary`, `project-writeup`, `project-tools`, `project-source-link`, `project-screenshots`, `project-year` (with `project-year-value` inside, holding only the year), `launch-button`, `post-title`, `post-date`, `post-text`, `all-posts-link`, `resume-content`, `resume-pdf`, `resume-link-github`, `resume-link-linkedin`, `resume-link-email`. Each optional project part's `data-testid` wraps both the part and its heading.

### Icons

- [x] AC-03.1 · S9, mouse · on load · `icons` contains 6 `icon` elements.
- [x] AC-03.2 · S9, mouse · on load · the `data-app` values read, in order: about, resume, blog, project, project, project.
- [x] AC-03.3 · S9, mouse · on load · the `icon-label` texts of the three `project` icons read, in order: Zephyr, Atlas, Moss.
- [x] AC-03.4 · S2, touch · on load · the `data-app` values read, in order: about, resume, blog, project, project, project.
- [x] AC-03.5 · S2, touch · on load · the `icon-label` texts of the three `project` icons read, in order: Zephyr, Atlas, Moss.
- [x] AC-03.6 · S9, mouse, zero-posts build · on load · there is no `icon` with `data-app="blog"`.

### About

- [x] AC-03.7 · S9, mouse · load `/` · `about-content` is visible inside `window`.

### Blog

- [x] AC-03.8 · S9, mouse · open Blog · `post-list` contains 3 `post-link` elements.
- [x] AC-03.9 · S9, mouse · open Blog · the `post-link-title` texts read, in order: Newest post with a long title that needs to wrap, Middle post, Oldest post.
- [x] AC-03.10 · S9, mouse · open Blog · the `post-link-date` texts read, in order: 1 Nov 2026, 1 Jun 2026, 15 Jan 2026.
- [x] AC-03.11 · S2, touch · open Blog · `post-list` contains 3 `post-link` elements.

### Project

- [x] AC-03.12 · S9, mouse · open Zephyr · `project-name` inside `window` reads "Zephyr".
- [x] AC-03.13 · S9, mouse · open Zephyr · `window-title` reads "Zephyr".
- [x] AC-03.14 · S9, mouse · open Zephyr · `project-icon-image` has a `naturalWidth` above 0 (the image loaded; icon pictures are never lazy-loaded).
- [x] AC-03.15 · S9, mouse · open Zephyr · `project-summary` is visible inside `window`.
- [x] AC-03.16 · S9, mouse · open Zephyr · `project-writeup` is visible inside `window`.
- [x] AC-03.17 · S9, mouse · open Zephyr · `project-tools` is visible inside `window`.
- [x] AC-03.18 · S9, mouse · open Zephyr · `project-source-link` is visible inside `window`.
- [x] AC-03.19 · S9, mouse · open Zephyr · `project-screenshots` is visible inside `window`.
- [x] AC-03.20 · S9, mouse · open Zephyr · `project-year-value` inside `window` reads "2026".
- [x] AC-03.21 · S9, mouse · open Zephyr · `launch-button` links to `https://apps.apple.com/app/id0000000001`.
- [x] AC-03.22 · S9, mouse · open Zephyr · `launch-button` has no `target` attribute, or `target="_self"`.
- [x] AC-03.23 · S9, mouse · open Zephyr · `launch-button` reads "View on App Store".
- [x] AC-03.24 · S9, mouse · open Atlas · `launch-button` links to `https://atlas.example.com/`.
- [x] AC-03.25 · S9, mouse · open Atlas · `launch-button` reads "Visit website".
- [x] AC-03.26 · S9, mouse · open Moss · `project-source-link` is absent.
- [x] AC-03.27 · S9, mouse · open Moss · `project-screenshots` is absent.
- [x] AC-03.28 · S9, mouse · open Moss · `project-year` is absent.
- [x] AC-03.29 · S2, touch · open Atlas · `launch-button` links to `https://atlas.example.com/`.

### Post

- [x] AC-03.30 · S9, mouse · open the newest post · `post-title` inside `window` reads "Newest post with a long title that needs to wrap".
- [x] AC-03.31 · S9, mouse · open the newest post · `post-date` reads "1 Nov 2026".
- [x] AC-03.32 · S9, mouse · open the newest post · `post-text` is visible.
- [x] AC-03.33 · S2, touch · open the newest post · `post-title` is visible inside `window`.
- [x] AC-03.41 · S9, mouse · open the newest post · `all-posts-link` links to `/blog/`.

### Resume

- [x] AC-03.34 · S9, mouse · open Resume · `resume-content` is visible inside `window`.
- [x] AC-03.35 · S9, mouse · open Resume · `resume-pdf` links to an address ending in `.pdf`.
- [x] AC-03.36 · S9, mouse · open Resume · `resume-link-github` links to an address starting with `https://github.com/`.
- [x] AC-03.37 · S9, mouse · open Resume · `resume-link-linkedin` links to an address starting with `https://www.linkedin.com/`.
- [x] AC-03.38 · S9, mouse · open Resume · `resume-link-email` links to an address starting with `mailto:`.
- [x] AC-03.39 · S9, mouse · open Resume · `window` contains no `tel:` link.
- [x] AC-03.40 · S2, touch · open Resume · `resume-content` is visible inside `window`.
- [x] AC-03.42 · S9, mouse · open Resume · `window-title` reads "Resume".
- [x] AC-03.43 · S9, mouse · request the `resume-pdf` address · the response status is 200 and its content type is `application/pdf`.

### IDs (D60)

- [x] AC-03.44 · S9, mouse · open Moss · the address is `/projects/moss-garden/`.

### Manual checks

- [ ] MC-03.1 · Before each release, Riaz reads the resume content and the PDF and confirms neither shows a phone number or home address (D40).
- [ ] MC-03.2 · On a real iPhone, a project's launch button for an App Store app opens the App Store app.

## Related

- `decisions.md`: D23, D35–D44, D56–D61, D65, D66, D75, D78.
- `01-viewports.md`: views, test matrix.
- `04-app-behaviour.md`: opening and closing windows, addresses, Back, keyboard.
- `05-design-system.md`: icons, labels, dates, window style.
- `07-content.md`: where content files live and how to add a project or post.

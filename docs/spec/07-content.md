# 07 · Content

Status: Built (every AC ticked passes in CI) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Built in section 5

## Summary

The content the site is built from, and how Riaz replaces it. Until Riaz writes the real text, the repo holds placeholder content (D66): lorem ipsum, dummy icons and example launch addresses. It is never published: the go-live waits for the real content (D81). Every content file is plain Markdown with a short header; the build checks it before publishing.

## Placeholder content in the repo (D66)

| Content | Placeholder |
| --- | --- |
| About (`src/content/about.md`) | A few paragraphs of lorem ipsum |
| Resume (`src/content/resume.md`) | Lorem ipsum sections; the real GitHub link; no LinkedIn or email until Riaz sets them (D78); the placeholder PDF (`public/resume.pdf`) |
| Projects (`src/content/projects/`) | 3 projects: 2 websites (launch addresses on `example.com`) and 1 App Store app (launch address `https://apps.apple.com/`), each with a dummy icon. One shows every optional part, one shows none (D38) |
| Posts (`src/content/posts/`) | 2 posts on different dates |
| Images (`src/content/images/`) | Dummy icons and one dummy screenshot |
| Site description (the `description` meta tag in `src/layouts/Base.astro`, shown by search engines) | "Riaz Khan: portfolio, resume and blog." One line for every page; a description per page comes after the first release (`roadmap.md`) |

## How Riaz adds or changes content

- **About:** edit the text under the header in `src/content/about.md`.
- **Resume:** edit the text in `src/content/resume.md`. The header holds the links: `github` (required), `linkedin` and `email` (optional, D78). Replace `public/resume.pdf` with the real PDF, same name. No phone number or home address (D40).
- **A project:** add `src/content/projects/<id>.md`. The file name is the project's ID and its address, `/projects/<id>/`; it never changes (D60). The header:

  | Field | Required | Example |
  | --- | --- | --- |
  | `name` | Yes | `Zephyr` (also the icon label and window title, D38) |
  | `order` | Yes | `1` is first; no two projects share a number (D41) |
  | `summary` | Yes | One line |
  | `icon` | Yes | `../images/zephyr.png` (a square image; at least 144px, so the 72px project-page icon stays sharp at 2x) |
  | `launch` | Yes | `{ kind: website, url: "https://…" }` or `{ kind: app-store, url: "https://apps.apple.com/…" }` (D44) |
  | `tools` | Yes | `[Swift, SwiftUI]` |
  | `source` | No | A link to the code |
  | `screenshots` | No | `[{ src: ../images/zephyr-home.png, alt: "Zephyr's home screen" }]` (at least 960px wide for sharp screens) |
  | `year` | No | `2026` |

  The text under the header is the write-up (D38).
- **A post:** add `src/content/posts/<id>.md` with `title` and `date` (`2026-12-16`, D39). The ID is the address, `/blog/<id>/`. The Blog icon appears once there is at least one post (D58).
- **Site description:** edit the `description` meta tag in `src/layouts/Base.astro`.
- **Headings inside content** start at `##`: the window title is the page's only top-level heading. The build stops if a page has a second one (a `# ` heading, or a line underlined with `===`). `#` inside a code block is fine.
- **Checking:** run `npm run build`: it checks every field, body text, `order` and headings, then builds the site. (`npm run check:content` alone checks only body text and `order`.) Every pull request also builds the real content, so a broken file stops the merge, not the publish.

## How it is built

- Schema: `src/content.config.ts` (`06`). LinkedIn and email are optional; screenshots are `{ src, alt }`.
- `scripts/check-content.mjs` (before the build) adds the checks a schema can't do: body text present, unique `order`.
- `scripts/check-built.mjs` (after every build, real and test) stops the build if a page has more than one top-level heading. Checking the built pages catches every way Markdown writes one, and ignores code blocks.
- Icons (desktop and project page) and screenshots are served at 1x and 2x (`densities`), so they stay sharp on high-density screens. An SVG is served once, as it is: it is sharp at any size.
- The resume page leaves out a link that isn't set (D78).
- `test.yml` runs `npm run build` (the real content) before the Playwright checks.

## Test content

- The default test content (`03`) keeps LinkedIn and email (AC-03.37 and .38 check them), and its newest post has `# a shell comment` inside a code block (AC-07.2). Atlas's screenshot has the alt text "Atlas home screen". Zephyr's icon is a PNG, so the 2x image is really made.
- The zero-posts build (`04`) also drops LinkedIn and email from the resume, to check they're left out.

## Acceptance checks

Default test build at S9 unless named. AC-07.3–.7, .9 and .10 load pages directly: a page's HTML is the same whether it is loaded or swapped in by the router, and the router path is covered in `03` and `04` (an exception to P8).

- [x] AC-07.1 · built-site check on a folder whose page has two `<h1>` · it fails, naming the page and saying "top-level headings".
- [x] AC-07.2 · built-site check on the default test build (a post has `# ` inside a code block) · it passes.
- [x] AC-07.3 · zero-posts build, load `/resume/` · `resume-link-linkedin` is absent.
- [x] AC-07.4 · zero-posts build, load `/resume/` · `resume-link-email` is absent.
- [x] AC-07.5 · zero-posts build, load `/resume/` · `resume-link-github` is visible (the page did render its links).
- [x] AC-07.6 · load `/projects/atlas/` · the screenshot's `alt` is "Atlas home screen".
- [x] AC-07.7 · load `/` · the Zephyr icon's image has a `srcset` with a `2x` candidate.
- [x] AC-07.8 · `.github/workflows/test.yml` runs `npm run build` (not a test build) before `npx playwright test`.
- [x] AC-07.9 · load `/projects/zephyr/` · `project-icon-image` has a `srcset` with a `2x` candidate.
- [x] AC-07.10 · load `/` · the Atlas icon (an SVG) has no `srcset` (no duplicate copy).

## How each check was proven to fail (P6)

Each change was made alone, the matching check run in Chromium and WebKit, then the change undone. Every one failed as it should.

| Check | Broken by |
| --- | --- |
| AC-07.1 | Allowing up to 100 top-level headings |
| AC-07.2 | Counting `#` text as a heading: the default test build itself stops (the check runs inside it), so no check can pass |
| AC-07.9 | No `densities` on the project-page icon |
| AC-07.10 | 2x for every icon, SVG included |
| AC-07.3, .4 | Always showing the LinkedIn link; always showing the email link |
| AC-07.5 | Removing the GitHub link |
| AC-07.6 | A generated alt text instead of the content's |
| AC-07.7 | Serving icons at 1x only |
| AC-07.8 | Commenting out the build step (this first passed: the check matched the comment; it now matches real steps only); removing the step; building the test content instead (`build:test`) |
| CI build of the real content | Misspelling `name` in a real project file: `npm run build` fails. A real post with a `===`-underlined heading: `npm run build` fails, naming the page |

**Manual checks**
- [ ] MC-07.1 · Right after the first publish, Riaz reads the live About, Resume, posts and projects and confirms nothing fake looks real (no stranger's profile, no fake contact details).

## Related

- `decisions.md`: D38–D41, D44, D58, D60, D66, D78.
- `03-app-model.md`: what each window shows.
- `06-tech-stack.md`: content format and commands.

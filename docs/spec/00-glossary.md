# 00 · Glossary

Shared terms for all spec files. If a term is used in a spec, it means exactly what it says here. **New terms are added here first**, before they are used anywhere else. Each idea has one name only.

This file holds **meanings only**. Rules, values and open items live in `decisions.md`, and definitions here do not reference them (no D#, O# or P# IDs).

## Screens and views

| Term | Meaning |
| --- | --- |
| **Viewport** | The visible browser area, measured in CSS pixels (width × height). |
| **View** | How the site arranges itself for the viewport. There are exactly two: the **desktop view** and the **phone view**. |
| **Desktop view** | The view that looks like a computer desktop: top bar, icons on a wallpaper, windows over it. |
| **Phone view** | The view for small viewports: top bar, icons in a grid, windows filling the screen. |
| **Desktop** | The area below the top bar that holds the wallpaper and the icons. |
| **Wallpaper** | The background of the desktop. |
| **Top bar** | The strip across the top of every page. |
| **Icon** | A small picture with a label that opens an app. |
| **Icon label** | The text under an icon. |
| **Icon picture** | The image or drawing of an icon, without its label. A project's icon picture is its own image. |
| **Window** | The panel an app opens in. |
| **Not found window** | The window shown for an address the site doesn't have. |
| **Window body** | The part of a window below the title bar, holding its content; it scrolls (`window-body`). |
| **Title bar** | The strip across the top of a window showing its title and the close icon. |
| **Window title** | The text in a window's title bar. |
| **Icon column** | The desktop view's arrangement of icons down the left side. |
| **Icon grid** | The phone view's arrangement of icons in rows. |
| **Icon area** | The icon column or icon grid as one element (`icons`). Screen readers know it as the navigation named "Apps". |
| **Cell** | The space one icon takes in the icon column or grid, including the spacing around it. |
| **Close icon** | The X button in a window's title bar that closes it. |
| **Bare desktop** | The desktop with no window open. |
| **Focus** | Which control the keyboard is on; pressing Enter acts on it. |
| **Responsive** | Rearranges to fit the space (e.g. more icons per row), instead of stretching. |
| **Safe area** | Parts of a real phone screen covered by hardware or system UI (notch, Dynamic Island, home indicator, rounded corners). |
| **Dynamic viewport height (dvh)** | A CSS unit that follows the visible height as mobile browser toolbars expand and collapse. |
| **Portrait / Landscape** | Taller than wide / wider than tall. |

## Addresses

| Term | Meaning |
| --- | --- |
| **Address** | The part of the web address after the domain, such as `/resume/`. Each window has one. |
| **ID** | The permanent short name of an app or post, used to build its address, such as `atlas` or `resume`. |
| **Back** | The browser's Back button, or the phone's back gesture, which returns to the previous history entry. |
| **History state** | A small note the site stores with a history entry, read when Back or Forward returns to it. |
| **Closed mark** | The history state that says a history entry is the bare desktop, not the About window. |
| **Direct load** | Opening an address by typing it, following a link from elsewhere, or reloading, as opposed to moving between windows inside the site. |
| **Router** | The script that swaps one window for another without reloading the page, and keeps the address and history in step. |
| **History entry** | One step the browser's Back button can return to. |

## Apps

| Term | Meaning |
| --- | --- |
| **App** | Anything that opens in a window from an icon: About, Resume, Blog or a project. A post is not an app: it opens in a window from the Blog app's post list. |
| **About app** | The app with a short introduction to Riaz. |
| **Resume app** | The app that holds Riaz's resume and contact links. |
| **Resume content** | Riaz's resume written out as text inside the Resume app (as opposed to the PDF file). |
| **Blog app** | The app whose window lists the posts. |
| **Post** | One blog article. |
| **Post list** | The list of posts in the Blog app's window. |
| **Project** | One piece of work Riaz built. |
| **App Store project** | A project whose live project is an App Store page. |
| **Website project** | A project whose live project is a website. |
| **Write-up** | A project's short description of what it is and how it was built. |
| **Tools used** | The languages, frameworks and services a project was built with. |
| **Optional part** | A part of a project that it may leave out: source code link, screenshots or year. |
| **Live project** | The real, public version of a project: its App Store page or its website. |
| **Launch button** | The button in a project's window that opens the live project. |
| **Launch address** | The address the launch button links to. |
| **Return link** | The "Return to portfolio" link on a website project, leading back to this site. |
| **Header** | The fields at the top of a content file, between two `---` lines. |
| **Alt text** | The text that stands in for an image for screen readers and when it can't load. |
| **Placeholder content** | Made-up text (lorem ipsum) standing in until Riaz writes the real content. |
| **Teaser page** | The "under construction" page that was live before this site. Kept in `archive/`, not published. |
| **Old course pages** | The COMP213 course site that was live before the teaser page. Kept in `archive/`, not published. |

## Building

| Term | Meaning |
| --- | --- |
| **Astro** | The tool that builds the site's pages into plain HTML ahead of time. |
| **Island** | An interactive part of a page that runs a framework such as React in the browser. |
| **Build** | Turning the source files into the finished site that gets published. |
| **Real build** | The build of the real content into `dist/`: what gets published. |
| **Smoke check** | A quick check that every page of the real build opens and its links, images and scripts load (`08`). |
| **Test build** | A build made with test content instead of the real content. The **default test build** uses the test content in `03`; the **zero-posts build** is the same without posts (and without the resume's LinkedIn and email); the **many-icons build** has more projects than fit on screen (`04`). |
| **Content check** | `scripts/check-content.mjs`: before a build, checks what the content format can't (`06`). |
| **Built-site check** | `scripts/check-built.mjs`: after a build, checks the finished pages (`06`). |
| **Proof check** | `scripts/check-proofs.mjs`: checks that every acceptance check has a row saying how it was proven able to fail (`06`). |
| **Favicon** | The site's small icon in browser tabs. The **home-screen icon** is the larger version a phone uses when the site is saved to its home screen. |
| **Code block** | Program code shown in a post, in a monospace box that scrolls sideways if needed. |
| **Trial build** | A small throwaway build that tries an approach before choosing it. |
| **Token** | A named design value (a colour, size or duration) set once in `tokens.css` and used everywhere. |
| **Speed budget** | The most JavaScript a page may send, checked by a test. |
| **Branch** | A separate line of work in git, merged into `main` when done. |
| **Pull request (PR)** | A request on GitHub to merge a branch into `main`, keeping a record of the change. |
| **Publish** | Building the site and putting it on GitHub Pages, done by the publish workflow (`deploy.yml`). |
| **Launch prep** | Section 7: everything needed to go live, short of going live. |
| **Go-live** | The first publish of this site, replacing the teaser page (section 8). |
| **Fix forward** | Undoing a bad publish by merging a fix, which publishes again, instead of restoring an older publish. |

## Accessibility & motion

| Term | Meaning |
| --- | --- |
| **Page cross-fade** | The browser's default animation when the router swaps a page (a view transition). See `05`. |
| **Reduced motion** | An operating-system setting asking sites to minimise animation (`prefers-reduced-motion`). |
| **Focus ring** | The visible outline showing which control the keyboard is on. |
| **Tap target** | The touchable area of a control. |
| **Contrast ratio** | How different two colours are in brightness; higher is easier to read. |

## Specs, testing & process

| Term | Meaning |
| --- | --- |
| **MVP** | The first release. |
| **Section** | One division of the build work, with its own spec file and branch. |
| **Decisions log** | `decisions.md`. The source of truth for every decision. |
| **Acceptance check (AC)** | A single pass/fail test of one result, with a fixed viewport, input type and expected result. |
| **Manual check (MC)** | A check done by a person instead of an automated test. |
| **Test matrix** | The fixed list of viewport sizes and input types the checks run at. Lives in `01`. |
| **Visible** | In a check: has a non-zero size and is not hidden. |
| **Absent** | In a check: not in the page at all. |
| **Links to** | In a check: the element's link address (`href`) is exactly the value given; the link is not followed. |
| **Test content** | The fixed, made-up projects and posts that acceptance checks run against. |
| **Main builder** | The agent that builds, with full context of all specs. |
| **Reviewer agent** | A fresh-context agent that checks the work against the specs. |
| **Verifier agent** | An agent that runs the automated checks. |
| **Council** | Three fresh-context agents, each reviewing with a different lens. |
| **Drift** | When docs, specs or scope stop matching each other or what was decided. |
| **Friction log** | `docs/process/friction-log.md`. Short notes on anything that slowed us down. |
| **Pattern** | A rule we follow from now on, promoted from the friction log. Lives in `docs/process/patterns.md`. |

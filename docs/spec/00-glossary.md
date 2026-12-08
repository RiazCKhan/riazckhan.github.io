# 00 · Glossary

Shared terms for all spec files. If a term is used in a spec, it means exactly what it says here. **New terms are added here first**, before they are used anywhere else. Each idea has one name only.

This file holds **meanings only**. Rules, values and open items live in `decisions.md`, and definitions here do not reference them (no D#, O# or P# IDs).

## Who is visiting

| Term | Meaning |
| --- | --- |
| **Host device** | The visitor's real device and browser (e.g. laptop Chrome, iPhone Safari). |
| **Phone or tablet** | A host device the site treats as touch-first. |
| **Desktop** | A host device the site treats as mouse-first. |
| **Viewport** | The visible browser area, measured in CSS pixels (width × height). |
| **Fine pointer** | A precise input: mouse or trackpad (CSS `pointer: fine`). |
| **Coarse pointer** | A finger on a touchscreen (CSS `pointer: coarse`). |
| **Safe area** | Parts of a real screen covered by hardware or system UI (notch, Dynamic Island, home indicator, rounded corners). |
| **Dynamic viewport height (dvh)** | A CSS unit that follows the visible height as mobile browser toolbars (e.g. Safari's address bar) expand and collapse. |

## How the site presents itself

| Term | Meaning |
| --- | --- |
| **Mode** | How the site is presented. There are exactly two: **framed** and **full-screen**. |
| **Framed mode** | The mode in which a drawn device sits on the stage and acts as the site's navigation. |
| **Full-screen mode** | The site fills the viewport and behaves like a normal website. No drawn device, no stage. |
| **Readable minimum** | The smallest size the drawn device may shrink to while its icon labels stay readable. |
| **Layout** | How full-screen mode arranges the home screen. |
| **Responsive** | Rearranges to fit the space (e.g. more icons per row), instead of stretching. |
| **Stage** | The background area around the device in framed mode. Holds the device; with the iPad add-on, the device switcher; and, with the rotation add-on, the lock toggle. |
| **Device** | The drawn hardware on the stage: an iPhone, or, with the iPad add-on, an iPad. |
| **Device frame** | The drawn body of the device: bezel, edges, back. |
| **Screen** | The live area on the front face of the device, where the home screen appears. |
| **Home screen** | The grid, plus status bar and dock. |
| **Icon** | A small picture on the home screen or in a folder panel that opens an app or a folder. |
| **Icon label** | The text under an icon. |
| **Status bar** | The strip across the top of the home screen showing time and signal, like an iPhone's. |
| **Grid** | The main area of the home screen, arranged in rows of icons. |
| **Dock** | The row of icons fixed at the bottom of the home screen. |
| **Folder** | An icon that opens a small panel of more icons on the home screen, like an iPhone folder. A folder is not an app. |
| **Folder panel** | The small panel of icons that a folder opens. |
| **Blog folder** | The folder that holds the posts. |
| **Post icon** | A post's icon inside the Blog folder's panel. |
| **Device switcher** | With the iPad add-on, controls on the stage to change the device. |
| **Initial state** | The state the site is in at the start of a visit. |
| **Portrait / Landscape** | Taller than wide / wider than tall. |
| **Rotate prompt** | A message asking the visitor to turn their device upright. |

## Apps

| Term | Meaning |
| --- | --- |
| **App** | Anything that opens in an app window or app page: a project, a post or the Resume app. Defined in `03`. |
| **Project** | One piece of work Riaz built. |
| **Post** | One blog article. |
| **App window** | Framed mode: the container an app opens in, over the stage. |
| **App page** | Full-screen mode: the app opens in the view, like a normal web page. |
| **Resume app** | The app that holds Riaz's resume and contact links. |
| **Resume content** | Riaz's resume written out as text inside the Resume app (as opposed to the PDF file). |
| **App Store project** | A project whose live project is an App Store page. |
| **Website project** | A project whose live project is a website. |
| **Optional part** | A part of a project's app that a project may leave out: source code link, screenshots or year. |
| **Launch address** | The address the launch button links to. |
| **Live project** | The real, public version of a project: its App Store page or its website. |
| **Launch button** | The button in a project's app window or app page that opens the live project. |
| **Return link** | The "Return to portfolio" link on a website project, leading back to this site. |

## 3D devices (desktop only)

| Term | Meaning |
| --- | --- |
| **Front face** | The side of the device with the screen. |
| **Back face** | The side opposite the screen. |
| **Left edge / right edge** | The narrow sides, named as seen when the front faces the visitor. |
| **Top edge / bottom edge** | The narrow ends. |
| **Rotate** | Any turning of the device. Umbrella word for spin and tilt (two axes). |
| **Spin** | Turning around the up-down line (Y axis), like a revolving door. |
| **Tilt** | Tipping the top toward or away from the visitor (X axis), like nodding. |
| **Roll** | Turning like a steering wheel (Z axis, through the screen). |
| **Lock toggle** | The button on the stage that switches between locked and rotation mode. |
| **Locked** | The state in which the device faces front and the home screen is usable. |
| **Rotation mode** | The unlocked state, in which the visitor drags to rotate the device. |
| **Inert** | A browser state that makes an area unclickable and unreachable by keyboard and screen readers. |
| **Snap-back** | The animation that returns the device to face front when it is locked. |
| **Renderer** | The technology that draws the device, such as CSS 3D or WebGL. |

## Accessibility & motion

| Term | Meaning |
| --- | --- |
| **Reduced motion** | An operating-system setting asking sites to minimise animation (`prefers-reduced-motion`). |
| **Focus ring** | The visible outline showing which control the keyboard is on. |
| **Tap target** | The touchable area of a control. |

## Specs, testing & process

| Term | Meaning |
| --- | --- |
| **MVP** | The first release. Anything marked post-MVP, Phase 2 or add-on is out of scope for it. |
| **Add-on** | A feature that is fully specified but built after the first release. |
| **Prototype** | A rough, temporary build used to test decisions on real screens before the real build. |
| **Decisions log** | `decisions.md`. The source of truth for every decision. |
| **Manual check (MC)** | A check done by a person instead of an automated test, used when automation can't reach the result. |
| **Test content** | The fixed, made-up projects and posts that acceptance checks run against. |
| **Acceptance check (AC)** | A single pass/fail test of one result, with a fixed viewport, input type and expected result. |
| **Test matrix** | The fixed list of viewport sizes and input types every AC is checked against. Lives in `01`. |
| **Main agent** | The agent that builds, with full context of all specs. |
| **Reviewer agent** | A fresh-context agent that checks the work against the specs. |
| **Verifier agent** | An agent that runs the automated ACs (e.g. Playwright) across the test matrix. |
| **Council** | A small group of models, each reviewing with a different lens. |
| **Friction log** | `docs/process/friction-log.md`. Short notes on anything that slowed us down. |
| **Pattern** | A rule we follow from now on, promoted from the friction log. Lives in `docs/process/patterns.md`. |

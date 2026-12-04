# 00 · Glossary

Shared terms for all spec files. If a term is used in a spec, it means exactly what it says here. **New terms are added here first**, before they are used anywhere else. Each idea has one name only.

Decision IDs (D#, O#) refer to `decisions.md`.

## Who is visiting

| Term | Meaning |
| --- | --- |
| **Host device** | The visitor's real device and browser (e.g. laptop Chrome, iPhone Safari). |
| **Phone or tablet** | A host device whose main input is touch, or any iPad (even with a trackpad attached). See D1. |
| **Desktop** | Any host device that is not a phone or tablet, including touchscreen laptops. See D1. |
| **Viewport** | The visible browser area, measured in CSS pixels (width × height). |
| **Short side** | The smaller of the viewport's width and height. |
| **Breakpoint** | A viewport size at which behaviour changes. |
| **Fine pointer** | A precise input: mouse or trackpad (CSS `pointer: fine`). |
| **Coarse pointer** | A finger on a touchscreen (CSS `pointer: coarse`). |
| **Safe area** | Parts of a real screen covered by hardware or system UI (notch, Dynamic Island, home indicator, rounded corners). Content must stay clear of them. |
| **Dynamic viewport height (dvh)** | A CSS unit that follows the visible height as mobile browser toolbars (e.g. Safari's address bar) expand and collapse. |

## How the site presents itself

| Term | Meaning |
| --- | --- |
| **Mode** | How the site is presented. There are exactly two: **framed** and **full-screen**. |
| **Framed mode** | Desktop only. A drawn device sits on the stage and acts as the site's navigation. See D1, D3. |
| **Full-screen mode** | The site fills the viewport and behaves like a normal website. No drawn device, no stage. Used by phones and tablets, and by desktop windows below the readable minimum. See D1, D3. |
| **Readable minimum** | The smallest size the drawn device may shrink to while its icon labels stay readable. Below it, a desktop uses full-screen mode. Value: to decide (O2). |
| **Layout** | Which home screen full-screen mode shows: **iPhone layout** or **iPad layout**. Short side ≥ 600 → iPad layout, otherwise iPhone layout. Both are responsive. See D2. |
| **Responsive** | Rearranges to fit the space (e.g. more icons per row), instead of stretching. |
| **Stage** | The background area around the device in framed mode. Holds the device, device switcher and lock toggle. Blank for now (D14). |
| **Device** | The drawn hardware on the stage: iPhone or iPad (Android in Phase 2). |
| **Device frame** | The drawn body of the device: bezel, edges, back. |
| **Screen** | The live area on the front face of the device. In framed mode it shows the home screen only (apps open in an app window). |
| **Home screen** | The grid of app icons, plus status bar and dock. |
| **Device switcher** | Controls on the stage to change the device: iPhone ⇄ iPad. Framed mode only. |
| **Initial state** | iPhone, facing front, locked, home screen. Every visit starts here (D11). |
| **Portrait / Landscape** | Taller than wide / wider than tall. |
| **Rotate prompt** | The message "Please turn your device upright", shown on a phone or tablet held in landscape. Never on desktop. See D4. |

## Apps

| Term | Meaning |
| --- | --- |
| **App** | A project or post, opened from an icon on the home screen. Defined in `03`. |
| **App window** | Desktop: the container an app opens in, over the stage, larger than the device. One at a time. Closed with its close icon or Esc. While open, the stage is inert. See D20, D21, D24. |
| **App page** | Phone or tablet: the app opens in the view, like a normal web page. See D22. |

## 3D devices (desktop only)

| Term | Meaning |
| --- | --- |
| **Front face** | The side of the device with the screen. |
| **Back face** | The opposite side (logo, defined in `05`). |
| **Left edge / right edge** | The narrow sides, named as seen when the front faces the visitor. |
| **Top edge / bottom edge** | The narrow ends. |
| **Rotate** | Any turning of the device. Umbrella word for spin and tilt (two axes). |
| **Spin** | Turning around the up-down line (Y axis), like a revolving door. Sideways drag. |
| **Tilt** | Tipping the top toward or away from the visitor (X axis), like nodding. Up/down drag. |
| **Roll** | Turning like a steering wheel (Z axis, through the screen). Not in MVP (D5). |
| **Lock toggle** | The button on the stage that switches between locked and rotation mode. |
| **Locked** | The default state. The device faces front and the home screen is usable. |
| **Rotation mode** | The unlocked state. The visitor drags to rotate the device. The screen plays the matrix-rain animation and the home screen is inert. |
| **Inert** | A browser state that makes an area unclickable and unreachable by keyboard and screen readers. |
| **Snap-back** | The animation that returns the device to face front when it is locked (~0.5s; instant under reduced motion). |
| **Renderer** | The technology that draws the device: CSS 3D (MVP) or WebGL (post-MVP). |

## Accessibility & motion

| Term | Meaning |
| --- | --- |
| **Reduced motion** | An operating-system setting asking sites to minimise animation (`prefers-reduced-motion`). |
| **Focus ring** | The visible outline showing which control the keyboard is on. |
| **Tap target** | The touchable area of a control (minimum 44 × 44px). |

## Specs, testing & process

| Term | Meaning |
| --- | --- |
| **MVP** | The first release. Anything marked post-MVP or Phase 2 is out of scope for it. |
| **Decisions log** | `decisions.md`. The source of truth for every decision. |
| **Acceptance check (AC)** | A single pass/fail test of one result, with a fixed viewport, input type and expected result. |
| **Test matrix** | The fixed list of viewport sizes and input types every AC is checked against. Lives in `01`. |
| **Main agent** | The agent that builds, with full context of all specs. |
| **Reviewer agent** | A fresh-context agent that checks the work against the specs. |
| **Verifier agent** | An agent that runs the automated ACs (e.g. Playwright) across the test matrix. |
| **Council** | A small group of models with distinct review lenses, used on key specs only. |
| **Friction log** | `docs/process/friction-log.md`. Short notes on anything that slowed us down. |
| **Pattern** | A rule we follow from now on, promoted from the friction log. Lives in `docs/process/patterns.md`. |

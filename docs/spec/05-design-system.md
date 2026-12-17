# 05 · Design system

Status: Built (every AC ticked passes in CI) · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Built in section 2 (tokens), section 4 (phone window, AC-05.10/.11) and section 6 (polish)

## Summary

The look of the site: muted cyberpunk, dark and green, professional (D67). Everything here is a **token**: a named value in one CSS file (`src/styles/tokens.css`) that every component uses, so the look can be changed in one place. Two exceptions, because they can't read CSS: the `theme-color` meta tag in `Base.astro` repeats `--color-bg` (checked by AC-05.19), and the favicon files in `public/` repeat `--color-raised` and `--color-accent` (D79). Changing either colour means editing `public/favicon.svg` and running `node scripts/make-favicons.mjs`.

## Colours (D67)

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#0B0F0C` | Desktop background, wallpaper base |
| `--color-window` | `#131A15` | Window body |
| `--color-raised` | `#1E2A22` | Top bar, title bars, buttons |
| `--color-border` | `#3A4F40` | Decorative borders (window outline, dividers) |
| `--color-accent` | `#6FBF7E` | Links, launch button, focus ring |
| `--color-text` | `#D6E2D8` | Main text |
| `--color-text-muted` | `#8FA596` | Dates, icon labels, secondary text |
| `--color-control-edge` | `#5E7A64` | Edges of buttons and other controls |

The last two are shades derived from the approved palette so contrast passes (D67).

**Contrast (D67), measured:**

| Pair | Ratio | Needs |
| --- | --- | --- |
| Text on window | 13.3 | 4.5 |
| Muted text on window | 6.7 | 4.5 |
| Muted text on raised | 5.7 | 4.5 |
| Accent on window | 8.0 | 4.5 (as link text) |
| Background-coloured text on accent (launch button) | 8.7 | 4.5 |
| Control edge on window | 3.8 | 3 |
| Control edge on raised | 3.2 | 3 |
| Accent focus ring on background | 8.7 | 3 |
| Border on window | 2.0 | Exempt (decorative) |

## Type (D68)

| Token | Value |
| --- | --- |
| `--font-text` | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` |
| `--size-body` | 16px |
| `--line-body` | 1.6 (line height of body text) |
| `--size-small` | 14px (dates, secondary text) |
| `--size-label` | 12px (icon labels) |
| `--size-title` | 14px mono (window titles, top bar name) |
| `--size-h1` | 24px mono (headings inside windows) |

No font files are downloaded. Sentence case everywhere. Dates read like "15 Dec 2026" (D68).

## Spacing and sizes

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` … `--space-6` | 4, 8, 12, 16, 24, 32px | All gaps and padding |
| `--top-bar-height` | 40px | Top bar |
| `--icon-cell` | 88px | One icon with its spacing (D55) |
| `--icon-cell-height` | 104px | One icon's height with its spacing: picture, gap and two label lines |
| `--icon-area-pad` | 16px | Padding around the icons: the icon column (desktop view) or icon grid (phone view) |
| `--icon-size` | 56px | The icon picture (the image or drawing, without its label) |
| `--window-gap` | 24px | Gap above and below a desktop window (D54) |
| `--window-width` | 60vw | Desktop window width (D54) |
| `--title-bar-height` | 44px | Window title bar (fits the 44px close button) |
| `--radius-window` | 10px | Desktop window corners (phone-view windows are square) |
| `--radius-icon` | 12px | Icon picture corners |
| `--tap-min` | 44px | Smallest tap target (D68) |
| `--motion-window` | 150ms | Window appear time (D68) |
| `--radius-small` | 6px | Small controls: the close button, tags, screenshots |
| `--radius-button` | 8px | Buttons (the launch and Download PDF buttons) |
| `--shadow-window` | `0 12px 40px rgb(0 0 0 / 45%)` | Desktop window shadow |
| `--wallpaper-opacity` | 0.05 | The wallpaper pattern's strength (under 6%) |

## Components

- **Top bar:** `--color-raised`, the text "Riaz Khan" (plain text, not a link) in `--font-mono` at `--size-title`, left aligned. Padding includes the top safe area through `--safe-top` (D74).
- **Icon:** a button-sized link (`--icon-cell` wide, at least `--tap-min` tall) with the picture above and the label below. Labels are muted, centred, at most 2 lines, then cut off with "…". The full label stays in the page for screen readers.
- **Window:** in the desktop view, `--color-window` body, 1px `--color-border` outline, `--radius-window`, a soft shadow. In the phone view, square corners, no outline and no shadow, with safe areas as inner padding (`01`). Title bar in `--color-raised` with the title in `--font-mono` and a close icon button (`--tap-min` square, `--color-control-edge` edge on focus or hover).
- **Launch button:** `--color-accent` background, `--color-bg` text, `--tap-min` tall.
- **Links:** `--color-accent`, underlined.
- **Focus ring:** 2px solid `--color-accent`, 2px offset, on every focusable element when focused by keyboard (`:focus-visible`).
- **Wallpaper (section 6):** `--color-bg` with a faint, still pattern of code characters in `--color-accent` at `--wallpaper-opacity`, drawn as a small SVG written into the CSS (no extra download, under 4 KB) and repeated. It sits on a layer behind the icons and windows, below the top bar. No animation.
- **Code blocks (section 6):** the code highlighter's `css-variables` theme, with its colours set from the tokens: background `--color-bg`, text `--color-text`, comments and punctuation `--color-text-muted`, keywords, functions, constants and links `--color-accent`. Code blocks have `--space-3` padding, `--radius-small` corners and `--font-mono` at `--size-small`.
- **Favicon (section 6, D79):** "RK" drawn as accent-green strokes on a `--color-raised` rounded square. Files in `public/`: `favicon.svg`, `favicon.ico` (32px) and `apple-touch-icon.png` (180px), linked from `Base.astro`. The PNG and ICO are made once from the SVG by `scripts/make-favicons.mjs` (which renders it in Playwright's Chromium) and committed.
- **Icons (built in section 3):** About, Resume (a document) and Blog are line icons drawn as inline SVG in `--color-accent`. Projects use their own image; dummy placeholder images until Riaz supplies real ones (D68).

## Motion (D68)

- A window appears with opacity 0 → 1 and scale 0.98 → 1 over `--motion-window` (**150ms**, D68), `ease-out`.
- With reduced motion, the window appears at once (no transition).
- While a phone window opens, the icons behind it stay visible for the same `--motion-window`, then hide (D77, `01`). With reduced motion they hide at once.
- Nothing else animates. The router's page cross-fade (the browser's default view-transition animation) is switched off for every part of the page (section 6).

## Acceptance checks

Sizes from the test matrix in `01`. Default test build. Pages are loaded directly: colours and sizes are the same whether a page is loaded or swapped in by the router (an exception to P8); AC-05.7, .8 and .14 open windows through the router. These run in section 6, except AC-05.9 and .13 (section 2) and AC-05.10 and .11 (section 4).

- [x] AC-05.1 · S9 · `window-title`'s computed colour against `window`'s title bar background has a contrast ratio of at least 4.5.
- [x] AC-05.2 · S9, load the newest post · `post-text`'s computed colour against `window`'s background is at least 4.5:1.
- [x] AC-05.3 · S9, load the newest post · `post-date`'s computed colour against `window`'s background is at least 4.5:1.
- [x] AC-05.4 · S9, load Atlas · `launch-button`'s text colour against its background is at least 4.5:1.
- [x] AC-05.5 · S9, press Tab until the first `icon` is focused · its computed `outline-width` is 2px.
- [x] AC-05.6 · S9, focus the first `icon` with Tab · the outline colour against `--color-bg` is at least 3:1.
- [x] AC-05.7 · S9, click an icon · `window`'s opening animation ends having run for 150ms of its own time (`animationend`, `elapsedTime` 0.15s), so the animation really runs. Events are used because a slow runner can draw no frame while a 150ms animation runs.
- [x] AC-05.8 · S9, reduced motion on, click an icon · no animation starts on `window` (recorded at `animationstart`, so a short one is not missed).
- [x] AC-05.9 · S9, load `/` · no request is made for a font file (`.woff`, `.woff2`, `.ttf`, `.otf`). *Runs in section 2.*
- [x] AC-05.10 · S2 · every `icon`'s height is at least 44px.
- [x] AC-05.11 · S2, load `/resume/` · `window-close`'s width and height are each at least 44px.
- [x] AC-05.12 · many-icons build, S9 · every `icon-label` is at most 2 lines tall (the long label needs more unclamped) (height ≤ 2 × its computed line height + 1px).
- [x] AC-05.13 · S9 · `--color-bg` on `html` computes to `#0B0F0C`. *Runs in section 2.*
- [x] AC-05.14 · S9, load `/`, close, click the Resume icon · the router starts a view transition, and when it is ready no animation belongs to a view-transition pseudo-element (so no page cross-fade).
- [x] AC-05.15 · S9 · the wallpaper layer's pattern (`mask-image`) is an inline SVG (`data:image/svg+xml`) under 4 KB.
- [x] AC-05.16 · S9 · `--wallpaper-opacity` is above 0 and under 0.06, and the wallpaper layer's computed opacity equals it.
- [x] AC-05.17 · S9, load `/`, close · every `icon-label`'s colour against `--color-bg` blended with `--color-accent` at `--wallpaper-opacity` is at least 4.5:1 (the worst spot of the wallpaper).
- [x] AC-05.18 · S9, load the newest post · every coloured piece of text in its code block has at least 4.5:1 contrast against the code block's background.
- [x] AC-05.19 · S9 · the `theme-color` meta tag equals `--color-bg` (one of the two exceptions in the summary).
- [x] AC-05.20 · S9, load `/` · the page links an SVG icon (`rel="icon"`, `type="image/svg+xml"`) and an `apple-touch-icon`, and both answer 200.
- [x] AC-05.21 · S9 · `/favicon.ico` answers 200 with an image.
- [x] AC-05.22 · every `.astro` and `.css` file in `src/` outside `tokens.css` · no colour literal (`#` hex, a colour function such as `rgb(`, `hsl(`, `oklch(`, or a colour name such as `white` or `black` in a colour property) and no `border-radius` (any corner) or `box-shadow` with a pixel value; each uses a token.
- [x] AC-05.23 · S9, load `/`, close · a 600 × 400 screenshot of the empty desktop right of the icons has more than 500 pixels that differ from `--color-bg` (the pattern really draws; AC-05.15 and .16 only read the CSS).

## How each check was proven to fail (P6)

Section 6. Each change was made alone, the matching check run in Chromium and WebKit, then the change undone. Every one failed as it should. AC-05.9 and .13 are proven in `06`; AC-05.10 and .11 in `04`.

| Check | Broken by |
| --- | --- |
| AC-05.1 | Window title in `--color-border` |
| AC-05.2, .3 | Post text in `--color-border`; dates in `--color-border` |
| AC-05.4 | Launch button text in `--color-text` |
| AC-05.5, .6 | A 1px focus ring; a focus ring in `--color-border` |
| AC-05.7, .8 | No window animation; no reduced-motion rule; AC-05.7 also: the window animation set to 300ms |
| AC-05.12 | Clamping labels at 4 lines (this check first ran on labels too short to wrap, so it could never fail; it now uses the many-icons build's long label) |
| AC-05.14 | Removing the rule that switches off the router's cross-fade |
| AC-05.15 | Loading the pattern from an outside file |
| AC-05.16 | `--wallpaper-opacity` at 0.1 |
| AC-05.17 | Icon labels in `--color-border` |
| AC-05.18 | Code comments in `--color-border` |
| AC-05.19 | `theme-color` set to `#000000` |
| AC-05.20 | Linking a missing home-screen icon |
| AC-05.21 | Building the test sites without `favicon.ico` |
| AC-05.22 | A pixel shadow in a component; a colour literal in a component (checked again with the wider pattern); `color: white` in a component |
| AC-05.23 | The original bug: an unescaped `</>` in the pattern, which makes the SVG invalid |

## Related

- `decisions.md`: D53, D54, D55, D67, D68, D71, D74, D77, D79.
- `01-viewports.md`: sizes, safe-area custom properties.
- `06-tech-stack.md`: where the token file lives.

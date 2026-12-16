# 05 · Design system

Status: Draft · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz · Built in section 2 (tokens), section 4 (phone window, AC-05.10/.11) and section 6 (polish)

## Summary

The look of the site: muted cyberpunk, dark and green, professional (D67). Everything here is a **token**: a named value in one CSS file (`src/styles/tokens.css`) that every component uses, so the look can be changed in one place. One exception: the `theme-color` meta tag in `Base.astro` repeats `--color-bg`, because meta tags can't read CSS.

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
| `--size-body` | 16px, line height 1.6 |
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

## Components

- **Top bar:** `--color-raised`, the text "Riaz Khan" (plain text, not a link) in `--font-mono` at `--size-title`, left aligned. Padding includes the top safe area through `--safe-top` (D74).
- **Icon:** a button-sized link (`--icon-cell` wide, at least `--tap-min` tall) with the picture above and the label below. Labels are muted, centred, at most 2 lines, then cut off with "…". The full label stays in the page for screen readers.
- **Window:** in the desktop view, `--color-window` body, 1px `--color-border` outline, `--radius-window`, a soft shadow. In the phone view, square corners, no outline and no shadow, with safe areas as inner padding (`01`). Title bar in `--color-raised` with the title in `--font-mono` and a close icon button (`--tap-min` square, `--color-control-edge` edge on focus or hover).
- **Launch button:** `--color-accent` background, `--color-bg` text, `--tap-min` tall.
- **Links:** `--color-accent`, underlined.
- **Focus ring:** 2px solid `--color-accent`, 2px offset, on every focusable element when focused by keyboard (`:focus-visible`).
- **Wallpaper (section 6):** `--color-bg` with a faint, still pattern of green code characters, under 6% opacity, drawn as a single small SVG repeated by CSS. No animation, no image download over 4 KB.
- **Icons (built in section 3):** About, Resume (a document) and Blog are line icons drawn as inline SVG in `--color-accent`. Projects use their own image; dummy placeholder images until Riaz supplies real ones (D68).

## Motion (D68)

- A window appears with opacity 0 → 1 and scale 0.98 → 1 over **150ms**, `ease-out`.
- With reduced motion, the window appears at once (no transition).
- While a phone window opens, the icons behind it stay visible for the same 150ms, then hide (D77, `01`). With reduced motion they hide at once.
- Nothing else animates. The router's own page cross-fade (the browser's view-transition default) is switched off (section 6).

## Acceptance checks

Sizes from the test matrix in `01`. These run in section 6, except AC-05.9 and .13 (section 2) and AC-05.10 and .11 (section 4).

- [ ] AC-05.1 · S9 · `window-title`'s computed colour against `window`'s title bar background has a contrast ratio of at least 4.5.
- [ ] AC-05.2 · S9, load the newest post · `post-text`'s computed colour against `window`'s background is at least 4.5:1.
- [ ] AC-05.3 · S9, load the newest post · `post-date`'s computed colour against `window`'s background is at least 4.5:1.
- [ ] AC-05.4 · S9, load Atlas · `launch-button`'s text colour against its background is at least 4.5:1.
- [ ] AC-05.5 · S9, press Tab until the first `icon` is focused · its computed `outline-width` is 2px.
- [ ] AC-05.6 · S9, focus the first `icon` with Tab · the outline colour against `--color-bg` is at least 3:1.
- [ ] AC-05.7 · S9, click an icon · `window` has a running animation lasting 150ms (`getAnimations()`), so the animation really runs.
- [ ] AC-05.8 · S9, reduced motion on, click an icon · `window` has no running animation.
- [ ] AC-05.9 · S9, load `/` · no request is made for a font file (`.woff`, `.woff2`, `.ttf`, `.otf`). *Runs in section 2.*
- [ ] AC-05.10 · S2 · every `icon`'s height is at least 44px.
- [ ] AC-05.11 · S2, load `/resume/` · `window-close`'s width and height are each at least 44px.
- [ ] AC-05.12 · S9 · every `icon-label` is at most 2 lines tall (height ≤ 2 × its computed line height + 1px).
- [ ] AC-05.13 · S9 · `--color-bg` on `html` computes to `#0B0F0C`. *Runs in section 2.*

## Related

- `decisions.md`: D54, D55, D67, D68, D74, D77.
- `01-viewports.md`: sizes, safe-area custom properties.
- `06-tech-stack.md`: where the token file lives.

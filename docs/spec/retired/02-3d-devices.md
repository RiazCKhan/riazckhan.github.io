> **Retired 2026-12-15 (D51).** The site switched to a desktop style with no drawn device. Kept for history only; do not build from this file. Decision IDs here may be superseded; see `decisions.md`.

# 02 · Interactive 3D Devices

Status: Draft · **Add-on: not in the first release (D45)** · Decisions live in `decisions.md` (this file applies them) · Owner: Riaz

> **This whole spec is an add-on.** It is kept ready for when rotation is built after the first release. Until then the device is flat and always faces front. The first release follows the build rules in D46 so this spec can be added without a rewrite. Where this file says "MVP", read "the first version of this add-on".
>
> The drawn iPad and the device switcher are a separate add-on (D47). Lines and checks here that switch to the iPad or use `device-switcher` apply only once that add-on is built too.

## Summary

In framed mode (desktops only), the visitor can unlock the drawn device and drag it to rotate it in 3D. It's a playful extra, not a way to use the apps.

## Where it is available

- **Framed mode only** (desktops, see `01`). Never in full-screen mode, so never on phones or tablets.
- Input: **click-and-drag with a mouse or trackpad only.** No touch, no scroll or swipe gestures.
- Browsers that can't do CSS 3D: the device shows facing front, and the lock toggle is not shown (D19).

## Device anatomy

The device is treated as a box. Directions are named as seen when the front faces the visitor.

| Part | Meaning |
| --- | --- |
| Front face | The side with the screen. |
| Back face | The opposite side. Shows a logo, defined in `05`. |
| Left edge / right edge | The narrow sides. |
| Top edge / bottom edge | The narrow ends. |

## Rotating (D5)

The device rotates on **two axes**.

| Turn | Axis | What it looks like | Drag |
| --- | --- | --- | --- |
| **Spin** | Y (up-down line) | Turning like a revolving door | Sideways |
| **Tilt** | X (side-to-side line) | Top tipping toward or away from the visitor, like nodding | Up / down |

- Spin and tilt have **no angle limits**: the visitor can turn the device all the way round and see the back face.
- **Roll** (Z axis, steering-wheel turn) is not in MVP.
- While dragging, text on the page is not selected (`user-select: none`) and the drag keeps working even if the pointer leaves the device (pointer capture).
- Releasing the mouse button anywhere, including outside the browser window, ends the drag.

## Lock toggle (D16, D17)

- The **lock toggle** sits on the stage, outside the device frame.
- The device starts **locked**: facing front, home screen usable.
- **Unlocking** enters **rotation mode**:
  - the home screen becomes **inert** (no clicks, no keyboard focus, hidden from screen readers);
  - the screen plays the **matrix-rain** animation (D7).
- **Locking** snaps the device back to face front in about **0.5s**, the animation stops, and the home screen is usable again.
- Label: "Unlock to rotate" when locked, "Lock" when unlocked. Exact wording and style in `05`.
- Accessibility: reachable by keyboard (Tab, then Enter or Space), visible focus ring, `aria-pressed` reflects the state, and the change is announced to screen readers. The toggle *is* the accessibility path: locked is the fully accessible default.

## Automatic lock and reset (D6, D8)

Anything that changes the device or the mode locks and resets the device first (facing front, locked):

- switching device (iPhone ⇄ iPad, iPad add-on, D47): the new device appears facing front and locked;
- the window shrinking below the readable minimum (mode changes to full-screen).

While an **app window** is open, the stage (including the lock toggle and switcher) is inert (D24).

## Reduced motion (D18)

When the visitor has reduced motion turned on:

- dragging to rotate still works;
- snap-back is **instant**;
- the screen shows a **still frame** of the matrix rain instead of the animation.

## Rendering approach (MVP)

- **CSS 3D transforms.** No 3D library in MVP.
- Only the **home screen** is inside the rotating device. Apps open in an app window outside it (D20).
- Safari needs special care with 3D: flattening of nested 3D elements, back-face visibility, and blurry text after snap-back. Check in WebKit (see ACs).

## Extensibility to WebGL (post-MVP)

**MVP does not build any of this.** It only keeps these parts separate so a WebGL renderer can be added later without a rewrite:

1. **Screen separate from the device body.** The home screen knows nothing about 3D; renderers wrap it.
2. **Rotation state separate from rendering.** Angles, lock state and drag handling live in one place, shared by any renderer.
3. **Device geometry in data.** Size, corner radius, bezel and camera position live in data, used by CSS now and a 3D model later.
4. **Hybrid path.** A WebGL device body with the real HTML screen layered on top (e.g. three.js `CSS3DRenderer`).
5. **Runtime renderer choice.** WebGL if supported and enabled, otherwise CSS 3D.
6. **Lazy loading.** Any 3D library loads only when the visitor first unlocks.

## Acceptance checks

Run at **M12 (1280 × 800, mouse)** unless stated. Selectors: `data-testid` `device`, `lock-toggle`, `home-screen`, `device-screen-animation`, `device-switcher`. "Facing front" means the device's computed transform is the identity matrix.

**Availability**
- [ ] AC-02.1 · M1–M10 (full-screen) · `lock-toggle` is not in the page.
- [ ] AC-02.2 · M11–M14 · `lock-toggle` is visible.

**Initial state**
- [ ] AC-02.3 · on load · `lock-toggle` has `aria-pressed="false"` (locked).
- [ ] AC-02.4 · on load · `device` is facing front.
- [ ] AC-02.5 · on load · `home-screen` does not have the `inert` attribute.

**Unlocking**
- [ ] AC-02.6 · click `lock-toggle` · it has `aria-pressed="true"`.
- [ ] AC-02.7 · after unlocking · `home-screen` has the `inert` attribute.
- [ ] AC-02.8 · after unlocking · `device-screen-animation` is visible.
- [ ] AC-02.9 · after unlocking, click an app icon · no app window opens.

**Dragging**
- [ ] AC-02.10 · unlocked, drag 200px sideways · spin angle changes by more than 10°.
- [ ] AC-02.11 · unlocked, drag 200px up · tilt angle changes by more than 10°.
- [ ] AC-02.12 · unlocked, drag sideways far enough to pass 180° · the back face is visible.
- [ ] AC-02.13 · **locked**, drag 200px sideways · `device` is still facing front.
- [ ] AC-02.14 · unlocked, drag and release the mouse outside the browser window · moving the mouse afterwards does not rotate the device.
- [ ] AC-02.15 · unlocked, with touch input · a touch drag does not rotate the device.

**Locking**
- [ ] AC-02.16 · unlocked and rotated, click `lock-toggle` · `device` is facing front within 600ms.
- [ ] AC-02.17 · after locking · `home-screen` does not have the `inert` attribute.
- [ ] AC-02.18 · after locking · `device-screen-animation` is not visible.

**Keyboard and screen readers**
- [ ] AC-02.19 · Tab to `lock-toggle` · a visible focus ring is shown.
- [ ] AC-02.20 · `lock-toggle` focused, press Enter · it unlocks.
- [ ] AC-02.21 · `lock-toggle` focused, press Space · it toggles.
- [ ] AC-02.22 · after toggling · the new state is announced (`aria-pressed` change, or an `aria-live` region).

**Automatic lock and reset**
- [ ] AC-02.23 · unlocked and rotated, click iPad in `device-switcher` · the iPad is facing front and `aria-pressed="false"`.
- [ ] AC-02.24 · unlocked at M12, resize to M16 · the mode is full-screen and `home-screen` does not have `inert`.
- [ ] AC-02.25 · open an app window · `lock-toggle` cannot be clicked or reached by Tab (D24).
- [ ] AC-02.31 · iPad add-on (D47) · open an app window · `device-switcher` cannot be clicked or reached by Tab (D24).

**Reduced motion** (Playwright `emulateMedia({ reducedMotion: 'reduce' })`)
- [ ] AC-02.26 · unlocked, drag 200px sideways · spin angle changes by more than 10°.
- [ ] AC-02.27 · unlocked and rotated, click `lock-toggle` · `device` is facing front on the next frame (no animation).
- [ ] AC-02.28 · unlocked · `device-screen-animation` has no running CSS animation (still frame).

**Browser engines**
- [ ] AC-02.29 · WebKit (Playwright) · after AC-02.16, a screenshot of the device matches the locked baseline (no flattening, no blurry text).
- [ ] AC-02.30 · on load · no 3D library files are requested (MVP uses CSS only).

## Related

- `decisions.md`: D5–D7, D16–D20, D24, D45, D47.
- `01-viewports.md`: modes, test matrix, readable minimum.
- `05-design-system.md` (to write): lock toggle and switcher components, back-face logo, matrix-rain animation.

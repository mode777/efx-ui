# Architecture

## Module map

```text
src/
├── index.ts              public barrel
├── rect.ts               Rect math and intersection
├── layout.ts             Stack rows/columns and alignRect
├── format.ts             formatInt
├── theme.ts              color helpers and default palette C
├── input.ts              InputSnapshot and EFX snapshot adapter
├── context.ts            Ui: hit testing, focus, capture, layers, clips
├── text/
│   ├── fit.ts            pure fitTextWith / fitTailWith
│   └── index.ts          fonts, DPI scale, measure/draw wrappers, cache
├── draw/
│   ├── shapes.ts         roundedRect, lines, badge, scrollbar, spinner
│   └── icons.ts          primitive icon painters
└── widgets/
    ├── button.ts         PaintStyle, paintButton, drawButton
    ├── checkbox.ts       drawCheckbox
    ├── text-field.ts     TextInput
    ├── scroll.ts         ScrollView / ScrollViewFrame
    ├── chips.ts          layoutChips / drawChips
    ├── tabs.ts           drawTabs
    ├── pill.ts           drawPill
    ├── panel.ts          drawPanel scaffold
    ├── slider.ts         slider
    ├── icon-button.ts    iconButton
    ├── drag.ts           Drag
    ├── modal.ts          drawModal
    ├── loading.ts        drawLoading
    └── toast.ts          drawToast
```

## State ownership

| State | Owner |
| --- | --- |
| Domain data: items, selection, filters, playback | Application |
| Hover, active ID, focus, pointer capture | `Ui` |
| Text editing, caret, delete repeat | `TextInput` |
| Scroll offsets | `ScrollView` |
| Drag state and last pointer position | `Drag` |
| Layers, base input, clip intersection | `Ui` |
| Font data, atlases, DPI scale | `text/index.ts` (module-level) |

Widgets draw immediately and return results. They do not retain a tree.

## Input model

- `beginFrame` snapshots input, clears `hitAny` and `hotId`, resets layers
  and the clip stack, and resets base input to enabled.
- `hover(r, id?)` checks `canInteract`, `pointerBlocked`, and rectangle
  containment; it records `hotId` when supplied.
- `press(r, id?)` checks the press edge and marks `hitAny`; `button` also
  clears focus.
- `beginCapture`/`endCapture` provide pointer capture for sliders and drags.
- `endFrame` clears focus on an unconsumed press and releases capture on
  release.

### Layers

Two mechanisms coexist:

1. **Base input + interactive layers** — the app turns base input off before
   drawing lower UI, then opens an interactive layer for the overlay. This is
   what the modal and loading overlay use.
2. **Blocking regions** — `beginLayer(id, { blocking: true, blockRect })`
   records a region that blocks lower layers on the next frame. It is useful
   when an overlay is drawn after lower widgets.

`hitAny` is internal press-consumption state used by the modal backdrop check
and by `Drag`'s `requireNoHit`. There is no public `markHit`.

### Clipping

EFX supports one non-nesting clip rectangle. `Ui` maintains a stack of clips,
intersects them, and applies only the current intersection to
`efx.graphics.setClipRect`. `ScrollView` pushes its viewport and pops it in
`end()`.

## Text and DPI

- `loadFonts` caches parsed `FontData` by path and bakes regular 20 px and
  semibold 24 px atlases at `logicalSize * dpiScale`.
- Layout coordinates are logical pixels; `drawText`/`measureText` scale by
  `1 / dpiScale`.
- `fitText` caches truncated strings by `font.size | floor(maxWidth) | value`
  with a 6000-entry bound.
- Pure fit helpers live in `text/fit.ts` so tests do not need EFX fonts.

## EFX runtime constraints

- **No directory-index require.** EFX resolves exact paths then a `.js`
  fallback; `require('./text')` does not resolve `text/index.js`. All internal
  imports use explicit paths such as `./text/index`.
- **No `efx` access at import time.** Modules reference `efx` only inside
  functions, so Node tests can import the bundle with a fake backend.
- **No DOM/Node dependencies.** The bundle targets neutral CommonJS. The build
  uses esbuild only for packaging.

## Build outputs

- `tsc` emits CommonJS modules and `.d.ts` declarations to `dist/`.
- `esbuild` bundles `src/index.ts` to `dist/efx-ui.js` as neutral CommonJS.
- `scripts/build-demo.sh` assembles `demo/` with the bundle, fonts, and demo
  entry.
- `scripts/build-efx-web.sh` exports a local EFX ref, applies
  `site-src/efx-web-high-dpi.patch` in a temporary tree, and builds
  `player_web` without modifying the EFX checkout.
- `scripts/build-site.sh` assembles `_site/` for GitHub Pages, including the
  EFX web player, a zip asset root with `main.js`, `efx-ui.js`, and fonts, and
  the static landing page.

## Testing strategy

- `tests/*.test.js` run with Node's built-in test runner against
  `dist/index.js` and `tests/fake-efx.js`.
- A fake graphics recorder captures draw calls for widget and shape tests.
- Synthetic `InputSnapshot`s drive focus, press, drag, slider, and layer tests.
- DPI tests use a fake font backend with `dpiScale: 2`.
- The demo and web player are verified separately via native capture and
  headless Chrome against the built Pages site.

## Design rules

1. Keep the kit free of app concepts (see `tools`-style boundary discipline;
   the source has no imports from outside `src/`).
2. Keep pure math in pure modules; do not read `efx` at import time.
3. Preserve pixel output when moving a widget; add a recording test.
4. Use explicit module paths for EFX runtime compatibility.
5. Prefer small stateful controllers (`TextInput`, `ScrollView`, `Drag`) over
   module-level mutable globals.

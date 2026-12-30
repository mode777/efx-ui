# Limitations

v0.1 deliberately keeps the surface small. These are known gaps, not bugs.

## Text input

- Cursor is always at the end of the value. There is no arrow-key cursor
  movement or text selection.
- No clipboard, cut/copy/paste, undo/redo, or IME composition.
- `TextInput` supports Backspace/Delete repeat, Enter/Escape blur handled by
  the app, and `maxLength` (default 48).
- `onChar` appends decoded characters; newlines and tabs are ignored.

## Accessibility and platform UI

- There is no accessibility tree, screen-reader support, or OS text input
  session.
- No native cursor-shape API; buttons do not change the pointer.
- No tooltips, context menus, dropdowns, tables, tree views, or color pickers.

## Layout and rendering

- Layout is explicit `row`/`column` stacks and `alignRect`. There is no
  flexbox, grid, wrapping text layout, or constraint solver.
- `drawPanel` uses fixed spacing tokens for its header/search/chips/options
  rows. Apps with different chrome should compose widgets directly.
- EFX has a single non-nesting clip rectangle; the kit intersects clips but
  cannot nest independent clip regions beyond that.
- Theme support is the default `C` palette plus per-button `PaintStyle`.
  There is no full theme object or runtime theme switch.
- Font roles are aliases of two baked atlases (regular 20, semibold 24).
- Rounded corners are polygons (5 segments per corner); there is no native
  rounded-rectangle primitive.

## Overlays and input

- Layers control input, not draw order. Apps draw lower UI first, turn base
  input off, then draw overlays.
- `hitAny` is internal press-consumption state; apps cannot explicitly claim a
  press except by calling `ui.press(rect)` on a background region.
- A modal's outside-click handling ignores a press that any widget consumed on
  the same frame. Opening a modal from a button therefore does not close it on
  the opening frame.
- `Ui.enabled` remains as a global off switch, but overlays should use base
  input plus layers.
- `blockRect` on a layer takes effect on the following frame.

## Web and tooling

- The single-file bundle and modular build target CommonJS. ESM/`import` is
  not emitted directly; use a bundler or TypeScript.
- The GitHub Pages demo requires the EFX web player built with the pinned
  Emscripten version (3.1.64) and EFX v0.7.0. Building EFX with a newer
  Emscripten can produce a different runtime; pin the SDK as the workflow does.
- EFX v0.7.0 does not expose Sokol's `high_dpi` flag, so the Pages build
  applies `site-src/efx-web-high-dpi.patch` to set `d.high_dpi = true` under
  Emscripten. Drop the patch once upstream exposes a native option.
- Interactive 60fps profiling is not instrumented by the kit; the test suite
  and capture paths are deterministic, but frame-time profiling is manual.

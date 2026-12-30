# Guide

This guide covers the frame model, input and focus, layers, layout, widgets,
and the patterns the Animation Lab and demo use.

## Frame lifecycle

```ts
const ui = new Ui();

function render() {
  const [w, h] = logicalWindowSize();
  efx.graphics.setCamera2D({ frame: [w, h] });
  ui.beginFrame();
  ui.setBaseInputEnabled(true);
  // draw and hit-test widgets
  ui.endFrame();
}
```

`beginFrame(snapshot?)` reads the current mouse state from EFX unless a
snapshot is passed. It resets per-frame state: `hitAny`, `hotId`, layers, the
clip stack, and base input. It also refreshes `keyboardCaptured` from
`focusId`.

`endFrame()` clears focus when a press did not land on any interactive region
and releases `activeId`/`captureId` on mouse-up.

A widget draws immediately and returns its result in the same call:

```ts
if (drawButton(ui, 'save', rect(20, 20, 90, 32), 'Save', { font: fonts.small })) {
  save();
}
```

## Input snapshots

For tests, pass a synthetic snapshot instead of touching `efx.mouse`:

```ts
ui.beginFrame({
  mx: 40,
  my: 30,
  pressed: true,
  released: false,
  down: true,
  wheelY: 0,
  time: 0,
});
```

The test suite uses this to exercise hit testing, focus, dragging, and layers
in Node with a fake `efx` object.

## Focus and text input

`TextInput` owns transient editing state while your app owns the string:

```ts
const input = new TextInput();
let query = '';

efx.keyboard.onChar((event) => input.handleChar(ui, event.char));

function update(dt: number) {
  input.update(ui, dt); // hold-to-repeat Backspace/Delete
}

function render() {
  // ...
  input.draw(ui, 'search', rect(20, 20, 240, 44), query, {
    placeholder: 'Search...',
    font: fonts.body,
    maxLength: 48,
    onChange: (next) => {
      query = next;
      refilter();
    },
  });
}
```

- `draw` registers the field, draws the caret when focused, and focuses it on
  press. It returns true on the press that focused it.
- `handleChar` appends to the focused field and respects `maxLength` (default
  48).
- `update` polls `backspace`/`delete` for initial delete, a 0.35 s hold delay,
  and 0.045 s repeat.
- `blur()` resets deletion state. Call it with `ui.focus(null)` on Enter/Escape.
- Input is ignored while `ui.canInteract` is false (base input blocked or a
  non-interactive layer).

The field is cursor-at-end only in v0.1. There is no selection, clipboard, or
undo.

## Layers and overlays

Layers control input, not draw order.

```ts
const overlayOpen = modalOpen || loading;
ui.setBaseInputEnabled(!overlayOpen);
// draw the main UI

if (loading) {
  ui.beginLayer('loading', { blocking: true });
  drawLoading(stage, { ... });
  ui.endLayer();
}

if (modalOpen) {
  ui.beginLayer('modal', { blocking: true, interactive: true });
  const closed = drawModal(ui, screen, {
    id: 'info',
    title: 'Info',
    titleFont: fonts.big,
    closeFont: fonts.body,
    body: (card) => drawBody(card),
  });
  ui.endLayer();
  if (closed) closeModal();
}
```

- `setBaseInputEnabled(false)` blocks hover/press for lower UI drawn outside an
  interactive layer.
- `beginLayer(id, { interactive: true })` lets that layer's widgets receive
  input while base input is off.
- `beginLayer(..., { blockRect })` also registers a region that suppresses
  lower layers on the next frame; this is useful when the overlay is drawn
  after lower widgets.
- `hitAny` is internal press-consumption state. `drawModal` uses it so the
  press that opened the modal does not immediately close it through the
  backdrop check. Drag surfaces use it to avoid starting after a widget
  consumed the same press. There is no public `markHit`.
- `drawLoading` draws only; wrap it in a non-interactive layer.
- `drawToast` never blocks input and returns false once expired.

`Ui.enabled` still exists as a global off switch, but app overlays should use
base input plus layers instead.

## Layout

Layout helpers are pure and testable:

```ts
const cols = row(body);
const sidebar = cols.take(260);
const stage = cols.takeRemaining();

const stack = column(sidebar, { pad: 10, gap: 8 });
const header = stack.take(30);
const list = stack.takeRemaining();

const button = alignRect(header, 30, 'vertical', 'center');
```

- `row(rect, opts?)` and `column(rect, opts?)` create a `Stack`.
- `Stack.take(size)` clamps to the remaining space and advances by `gap`.
- `Stack.takeRemaining()` consumes the rest.
- `alignRect(outer, size, axis, align)` aligns a single size inside a
  rectangle while keeping the cross axis.
- There is no flexbox or constraint solver; keep layout explicit.

## Widgets

### Buttons and checkbox

```ts
drawButton(ui, 'save', r, 'Save', { font: fonts.small, kind: 'primary' });
drawCheckbox(ui, 'loop', r, loop, 'Loop', fonts.small);
```

`drawButton` kinds are `default`, `primary`, `ghost`, and `info`. For custom
painted buttons, use `paintButton(r, label, font, style, hover, pressed, selected?)`
with a `PaintStyle`; selected beats pressed, pressed beats hover, hover beats
default.

### Scroll views and lists

```ts
const view = scroller.begin(ui, 'anim-list', listRect, {
  contentHeight: clips.length * ROW_H + 4,
  wheelStep: 58,
});

const { start, end } = view.visibleRange(ROW_H, clips.length);
for (let i = start; i < end; i += 1) {
  const row = rect(listRect.x + 8, view.rowTop(i, ROW_H), listRect.w - 16, ROW_H - 3);
  const hover = view.hover(row);
  drawRow(row, clips[i], hover);
  if (view.button(row, `clip-${clips[i].id}`)) select(clips[i]);
}
view.end();
```

- `ScrollView` stores offsets by ID, clamps to content, consumes wheel input
  while hovered, intersects the clip stack, and draws the scrollbar.
- `ScrollViewFrame.hover/button` are clip-aware: the pointer must be inside the
  viewport.
- `visibleRange(itemHeight, count)` returns a fixed-height virtualization
  window with one row of overscan.
- `reset(id)` and `scrollTo(id, offset)` update the stored offset.
- `end()` restores the previous clip and draws the scrollbar.

### Chips, tabs, pills

```ts
const chips = layoutChips(
  [{ key: 'all', label: 'All 97' }, { key: 'city', label: 'City 37' }],
  x, y, maxW, fonts.tiny,
);
drawChips(ui, chips.items, selectedChip, fonts.tiny, (key) => { selectedChip = key; });

const active = drawTabs(ui, tabRect, items, currentTab, fonts.small, (id) => {
  currentTab = id;
});
drawPill(pillRect, '97 characters', fonts.tiny);
```

`layoutChips` wraps at 32 px row height with 6 px gaps. `drawChips` returns the
clicked key or null. `drawTabs` returns the active ID and updates the underline
on the same frame as the click.

### Panel scaffold

`drawPanel` shares the library-panel structure:

```ts
const frame = drawPanel(ui, panel, {
  title: 'CHARACTERS',
  meta: '97 of 97 characters',
  titleFont: fonts.medium,
  metaFont: fonts.tiny,
  search: {
    id: 'char-search',
    value: charQuery,
    placeholder: 'Search characters...',
    font: fonts.body,
    maxLength: 48,
    onChange: (value) => { charQuery = value; refilter(); },
  },
  chips: {
    items: chipItems,
    selected: charFilter,
    font: fonts.tiny,
    onChange: (key) => { charFilter = key; refilter(); },
  },
  action: {
    id: 'random-char',
    label: 'RND',
    font: fonts.tiny,
    onClick: pickRandom,
  },
  options: {
    height: 32,
    gapBefore: 5,
    gapAfter: 7,
    draw: (row) => drawOptions(row),
  },
  textInput: input,
});
// frame.listRect, frame.searchFocused, frame.chipsHeight
```

The scaffold draws the background, divider, heading/meta, optional action,
search, chips, and optional options row. The app owns the list below
`frame.listRect`.

### Slider

```ts
const scrub = slider(ui, 'timeline', track, progress, {
  hitPadding: 8,
  disabled: duration <= 0,
});
if (scrub.changed) seek(scrub.value * duration);
scrubbing = scrub.dragging;
```

The slider captures the pointer, clamps to 0..1, and reports `changed` and
`dragging`. It draws the track, fill, and knob; the caller formats labels.

### Icon button

```ts
iconButton(ui, 'play', playRect, {
  font: fonts.body,
  style: { fill: C.card, stroke: C.line, radius: 8 },
  color: C.muted,
  hoverColor: C.text,
  onClick: togglePlaying,
  draw: (r, color) => drawPlayIcon(r, color),
});
```

`onClick` runs after the press edge and before the icon is painted, so
state-dependent icons (play/pause) update on the click frame.

### Drag surfaces

```ts
const drag = new Drag();
// ...
const state = drag.update(ui, 'orbit', stage, {
  requireNoHit: true,
  blockStart: contains(playbar, ui.mx, ui.my),
});
if (state.dx || state.dy) orbit(state.dx, state.dy);
```

`Drag` starts on press inside the rect, captures the pointer, reports per-frame
deltas, and ends on release. `requireNoHit` suppresses a start when a widget
already consumed the press; `blockStart` suppresses starting over a region
without ending an active drag.

### Shapes and icons

`roundedRect`, `drawHLine`, `drawVLine`, `drawBadge`, `drawScrollbar`,
`arcPoints`, `drawSpinner`, and icon painters (`drawPlayIcon`, `drawPauseIcon`,
`drawChevron`, `drawRestartIcon`, `drawFrameIcon`, `drawSearchIcon`,
`drawCheckIcon`, `drawCloseIcon`) are exported for app-specific composition.

## Text and DPI

```ts
const fonts = loadFonts({
  regular: 'fonts/ChakraPetch-Regular.ttf',
  semibold: 'fonts/ChakraPetch-SemiBold.ttf',
});
```

- Fonts bake at `logicalSize * dpiScale` (regular 20, semibold 24).
- `measureText` and `drawText` apply `1 / dpiScale`.
- `lineHeightFor(logical)` converts a logical line height for wrapped
  `drawText` options.
- `fitText` appends `...`; `fitTail` keeps the tail of focused input.
- `fitTextWith` and `fitTailWith` accept an injected measure function.

## Theme

`C` in `theme.ts` is the default palette. Widgets use the tokens directly; the
quickest way to restyle is to wrap composition in app-specific draw helpers or
override a `PaintStyle` for custom buttons. There is no theme object yet.

## Patterns

- **Wheel routing:** call `stage.zoom(wheel)` before drawing the panels when
  the pointer is over the stage; `ScrollView` consumes its own wheel input
  while drawing. Check `ui.canInteract` first.
- **Global shortcuts:** ignore shortcuts while `ui.focusId` is set (or
  `ui.keyboardCaptured`). Route Enter/Escape to `ui.focus(null)` and
  `textInput.blur()`.
- **Focus restore:** save `ui.focusId` when opening a modal, clear it, and
  restore it when closing through the close button or Escape. An outside click
  restores focus but `endFrame` clears it again, which matches normal
  click-away behavior.
- **Overlay opening press:** if a button opens a modal in the same frame, the
  modal's backdrop check uses `!ui.hitAny` to ignore that press.
- **Background press regions:** a non-widget surface such as a playbar
  background can call `ui.press(rect)` to consume the press and prevent focus
  loss or drag starts.

## Testing

Tests run in Node with a fake `efx` object (see `tests/fake-efx.js`). They
import the compiled `dist/index.js` and never need a rendering surface. To add
a widget, add a recording test for its draw calls and interaction, plus a
pure test for any layout math.

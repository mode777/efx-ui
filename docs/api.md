# API reference

All symbols are exported from the package entry (`src/index.ts`,
`dist/index.js`, or the single-file bundle `dist/efx-ui.js`). EFX global types
come from [`types/efx.d.ts`](../types/efx.d.ts).

## Rect, layout, and format

### `rect.ts`

| Export | Signature | Notes |
| --- | --- | --- |
| `Rect` | `{ x: number; y: number; w: number; h: number }` | Logical pixels |
| `rect` | `(x, y, w, h) => Rect` | Constructor |
| `inset` | `(r, amount) => Rect` | Inset on all sides |
| `contains` | `(r, x, y) => boolean` | Right/bottom edges are exclusive |
| `clamp` | `(value, min, max) => number` | — |
| `intersect` | `(a, b) => Rect` | Non-overlap collapses to zero size |

### `layout.ts`

| Export | Signature | Notes |
| --- | --- | --- |
| `StackAxis` | `'vertical' \| 'horizontal'` | — |
| `CrossAlign` | `'start' \| 'center' \| 'end'` | — |
| `StackOptions` | `{ pad?: number; gap?: number }` | — |
| `Stack` | `new Stack(r, axis, opts?)` | Cursor layout inside `r` |
| `Stack.remaining` | `readonly number` | Space left along the axis |
| `Stack.take` | `(size) => Rect` | Clamped to remaining space; adds gap |
| `Stack.takeRemaining` | `() => Rect` | Consumes the rest |
| `column` | `(r, opts?) => Stack` | Vertical stack |
| `row` | `(r, opts?) => Stack` | Horizontal stack |
| `alignRect` | `(outer, size, axis, align) => Rect` | Aligns one dimension, keeps the other |

### `format.ts`

- `formatInt(value: number): string` — groups thousands; negatives clamp to 0.

## Theme

### `theme.ts`

- `hexColor(hex: number, alpha = 1): Color`
- `withAlpha(color: Color, alpha: number): Color`
- `mix(a: Color, b: Color, t: number): Color`
- `C` — default palette tokens: `bg`, `bgSoft`, `panel`, `panel2`,
  `panelRaised`, `panelDeep`, `stage`, `stageTop`, `line`, `lineStrong`,
  `lineFaint`, `text`, `muted`, `dim`, `accent`, `accent2`, `amber`, `danger`,
  `black`, `white`, `darkInk`, `card`, `cardHover`, `accentWash`,
  `accent2Wash`, `amberWash`, `dangerWash`, `overlay`.

## Input and context

### `input.ts`

- `InputSnapshot` — `{ mx, my, pressed, released, down, wheelY, time }`
- `snapshotInput(): InputSnapshot` — reads `efx.mouse` and `efx.time.now`

### `context.ts`

- `LayerOptions` — `{ blocking?: boolean; interactive?: boolean; blockRect?: Rect }`
- `Ui`:
  - Per-frame fields: `mx`, `my`, `pressed`, `released`, `down`, `wheelY`,
    `time`, `hitAny`, `hotId`, `activeId`, `captureId`, `focusId`,
    `keyboardCaptured`, `enabled`.
  - `beginFrame(snapshot?)` / `endFrame()`
  - `setBaseInputEnabled(enabled)` — block or allow lower UI input
  - `beginLayer(id, opts?)` / `endLayer()` — overlay input layers
  - `hover(r, id?)` / `press(r, id?)` / `button(r, id?)`
  - `focused(id)` / `focus(id | null)`
  - `beginCapture(id)` / `endCapture()` / `isCaptured(id)`
  - `pushClip(r | null)` / `popClip()` — intersected clip stack applied to EFX
  - `canInteract` — true when the current layer may receive input
  - `inputBlocked` — true when input is suppressed for the current layer

## Text

### `text/index.ts`

| Export | Signature |
| --- | --- |
| `Fonts` | `{ tiny, small, body, medium, title, big: EfxFont }` |
| `FontOptions` | `{ regular?: string; semibold?: string }` |
| `loadFonts` | `(opts?: FontOptions) => Fonts` |
| `uiTextScaleValue` | `() => number` |
| `lineHeightFor` | `(logical: number) => number` |
| `measureText` | `(font, value) => TextBounds` |
| `drawText` | `(value, font, x, y, opts?) => TextBounds` |
| `drawLabel` | `(value, font, x, y, color, align?) => TextBounds` |
| `fitText` | `(value, font, maxWidth) => string` |
| `fitTail` | `(value, font, maxWidth) => string` |

Default font paths are `fonts/ChakraPetch-Regular.ttf` and
`fonts/ChakraPetch-SemiBold.ttf`. `tiny/small/body` alias regular 20;
`medium/title/big` alias semibold 24.

### `text/fit.ts`

- `MeasureWidth = (value: string) => number`
- `fitTextWith(value, maxWidth, measure): string`
- `fitTailWith(value, maxWidth, measure): string`

## Drawing

### `draw/shapes.ts`

- `roundedRect(r, radius, fill?, stroke?, lineWidth?)`
- `drawHLine(x, y, w, color)` / `drawVLine(x, y, h, color)`
- `drawBadge(r, label, font, textColor, fill)`
- `drawScrollbar(track, scroll, content, viewport)`
- `arcPoints(cx, cy, radius, start, end, segments): Vec2[]`
- `drawSpinner(cx, cy, radius, phase, color)`

### `draw/icons.ts`

`drawPlayIcon`, `drawPauseIcon`, `drawChevron(r, direction, color)`,
`drawRestartIcon`, `drawFrameIcon`, `drawSearchIcon(cx, cy, radius, color)`,
`drawCheckIcon`, `drawCloseIcon`.

## Widgets

### Button — `widgets/button.ts`

- `PaintStyle` — `fill`, `hoverFill`, `pressFill`, `selectedFill`, `stroke`,
  `hoverStroke`, `selectedStroke`, `text`, `selectedText`, `radius`, `align`,
  `padding`
- `paintButton(r, label, font, style, hover, pressed, selected?)`
- `DrawButtonOptions` — `{ kind?: 'default' | 'primary' | 'ghost' | 'info'; font; radius?; padding? }`
- `drawButton(ui, id, r, label, opts): boolean`

### Checkbox — `widgets/checkbox.ts`

- `drawCheckbox(ui, id, r, checked, label, font): boolean`

### Text field — `widgets/text-field.ts`

- `TextFieldOptions` — `{ placeholder; font; maxLength?; onChange? }`
- `TextInput`:
  - `draw(ui, id, r, value, opts): boolean` — returns true on focus press
  - `handleChar(ui, char): boolean`
  - `update(ui, dt): void`
  - `blur(): void`

### Scroll — `widgets/scroll.ts`

- `ScrollViewOptions` — `{ contentHeight: number; wheelStep?: number }`
- `ScrollViewFrame` — `id`, `rect`, `offset`, `contentHeight`, `maxScroll`,
  `hover(r)`, `button(r, id?)`, `visibleRange(itemHeight, count)`,
  `rowTop(index, itemHeight)`, `end()`
- `ScrollView` — `begin(ui, id, r, opts)`, `reset(id)`, `scrollTo(id, offset)`,
  `resetAll()`

### Chips — `widgets/chips.ts`

- `ChipItem` — `{ key: string; label: string }`
- `ChipSpec` — `ChipItem & { r: Rect }`
- `layoutChips(items, x, y, maxW, font): { items: ChipSpec[]; height: number }`
- `drawChips(ui, chips, selectedKey, font, onSelect?): string | null`

### Tabs — `widgets/tabs.ts`

- `TabItem` — `{ id: string; label: string }`
- `drawTabs(ui, r, items, selectedId, font, onSelect?): string`

### Pill — `widgets/pill.ts`

- `PillOptions` — `{ fill?, stroke?, textColor?, radius?, padding?, textOffsetY? }`
- `drawPill(r, label, font, opts?)`

### Panel — `widgets/panel.ts`

- `PanelAction` — `{ id, label, font, width?, height?, kind?, radius?, padding?, onClick }`
- `PanelSearch` — `{ id, value, placeholder, font, maxLength?, onChange }`
- `PanelChips` — `{ items, selected, font, onChange }`
- `PanelOptions` — `{ height, gapBefore?, gapAfter?, draw(r) }`
- `PanelConfig` — `{ title, meta, titleFont, metaFont, search, chips, action?, options?, textInput, pad? }`
- `PanelResult` — `{ listRect, searchFocused, chipsHeight }`
- `drawPanel(ui, panel, cfg): PanelResult`

### Slider — `widgets/slider.ts`

- `SliderOptions` — `{ hitPadding?, knobRadius?, trackColor?, fillColor?, knobColor?, disabled? }`
- `SliderResult` — `{ value, changed, dragging }`
- `slider(ui, id, track, value, opts?): SliderResult`

### Icon button — `widgets/icon-button.ts`

- `IconButtonOptions` — `{ font, style, draw(r, color), onClick?, color?, hoverColor?, disabled? }`
- `iconButton(ui, id, r, opts): boolean`

### Drag — `widgets/drag.ts`

- `DragOptions` — `{ requireNoHit?, blockStart?, disabled? }`
- `DragState` — `{ active, started, ended, dx, dy, x, y }`
- `Drag` — `update(ui, id, r, opts?): DragState`

### Modal — `widgets/modal.ts`

- `ModalConfig` — `{ id, title, titleFont, closeFont, width?, height?, pad?, body(card) }`
- `drawModal(ui, screen, cfg): boolean` — true when backdrop or close closes it

### Loading — `widgets/loading.ts`

- `LoadingConfig` — `{ title, detail, titleFont, detailFont, time }`
- `drawLoading(screen, cfg)`

### Toast — `widgets/toast.ts`

- `ToastConfig` — `{ message, error, until, now, font, screenWidth, top }`
- `drawToast(cfg): boolean`

# efx-ui

[![pages](https://github.com/mode777/efx-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/mode777/efx-ui/actions/workflows/pages.yml)
[![license](https://img.shields.io/badge/license-MIT-56d6c9.svg)](LICENSE)

An immediate-mode UI kit for the [EFX](https://github.com/mode777/efx) engine.
It gives EFX applications buttons, text fields, scrolling lists, panels,
sliders, drag surfaces, modals, loading cards, and toasts without a DOM, a
retained widget tree, or any runtime dependency beyond the `efx` API.

![efx-ui demo](docs/demo-preview.png)

## Live demo

The demo runs in the browser on the EFX v0.7 web player via GitHub Pages:

**<https://mode777.github.io/efx-ui/>**

[![efx-ui Pages site](docs/site-preview.png)](https://mode777.github.io/efx-ui/)

The Pages site is built and deployed by `.github/workflows/pages.yml` on
**every push to `main`** (and can be run manually via `workflow_dispatch`). It
checks out EFX v0.7.0, applies
[`site-src/efx-web-high-dpi.patch`](site-src/efx-web-high-dpi.patch) (enables
Sokol's high-DPI framebuffer so the canvas backing matches `devicePixelRatio`),
builds `player_web` with Emscripten 3.1.64, packs the demo bundle and fonts
into `demo-assets.zip`, and publishes the static site. See
[`site-src/`](site-src/) and [`scripts/build-site.sh`](scripts/build-site.sh).

## Why efx-ui

EFX exposes 2D drawing, text, and raw input, not widgets. `efx-ui` fills that
gap with a small library that:

- **Draws immediately and retains only interaction state** — focus, active IDs,
  pointer capture, scroll offsets, and input layers.
- **Uses the same rectangles for drawing and hit testing** — no separate layout
  tree to synchronize.
- **Handles DPI-aware text** — fonts bake at device density and draw at
  `1 / dpiScale` while layout stays in logical pixels.
- **Stays portable** — pure TypeScript compiled to CommonJS, with no DOM, Node,
  or npm runtime dependency.
- **Ships as one file or a module folder** — drop `dist/efx-ui.js` into an EFX
  resource root and `require('efx-ui')`.

## Quick start

### 1. Copy the files into an EFX resource root

The smallest setup uses the single-file bundle:

```text
my-app/
├── main.js
├── efx-ui.js              copied from dist/efx-ui.js
└── fonts/
    ├── ChakraPetch-Regular.ttf
    ├── ChakraPetch-SemiBold.ttf
    └── OFL.txt
```

Fonts are included in [`fonts/`](fonts/) and are SIL OFL 1.1. `efx-ui.js` is
committed under [`dist/`](dist/) so you can copy it without building.

### 2. Write an EFX entry module

```js
const {
  C,
  TextInput,
  Ui,
  drawButton,
  drawCheckbox,
  drawText,
  loadFonts,
  rect,
  roundedRect,
} = require('efx-ui');

const ui = new Ui();
const input = new TextInput();
let fonts = null;
let name = '';
let enabled = true;
let clicks = 0;

efx.keyboard.onChar((event) => input.handleChar(ui, event.char));

function update(dt) {
  input.update(ui, dt);
}

function render() {
  const dpi = efx.window.dpiScale > 0 ? efx.window.dpiScale : 1;
  const w = Math.max(320, Math.round((efx.window.width || 1024) / dpi));
  const h = Math.max(240, Math.round((efx.window.height || 600) / dpi));
  efx.graphics.setCamera2D({ frame: [w, h] });
  ui.beginFrame();
  if (!fonts) fonts = loadFonts();

  efx.graphics.setClearColor(C.bg);
  efx.graphics.drawRect(0, 0, w, h, { color: C.bg });

  const card = rect((w - 420) / 2, (h - 230) / 2, 420, 230);
  roundedRect(card, 14, C.panel, C.lineStrong, 1);
  drawText('Hello EFX UI', fonts.title, card.x + 20, card.y + 18, { color: C.text });

  input.draw(ui, 'name', rect(card.x + 20, card.y + 60, 380, 44), name, {
    placeholder: 'Type...',
    font: fonts.body,
    maxLength: 40,
    onChange: (next) => {
      name = next;
    },
  });

  if (
    drawCheckbox(ui, 'enabled', rect(card.x + 20, card.y + 122, 160, 32), enabled, 'Enabled', fonts.small)
  ) {
    enabled = !enabled;
  }
  if (
    drawButton(ui, 'click', rect(card.x + 220, card.y + 122, 100, 32), 'Click', {
      font: fonts.small,
      radius: 6,
    })
  ) {
    clicks += 1;
  }
  drawText(`${clicks} clicks`, fonts.tiny, card.x + 20, card.y + 176, { color: C.muted });

  ui.endFrame();
}

module.exports = { update, render };
```

### 3. Run it with EFX

```sh
efx-player my-app
```

`efx` is expected to be available globally inside the EFX runtime. `efx-ui`
never touches `efx` at import time, so the same modules can be unit-tested in
Node with a fake backend (see [`tests/`](tests/)).

## Using the modular build

`npm run build` produces two forms:

| Output | Use |
| --- | --- |
| `dist/efx-ui.js` | Single-file CommonJS bundle; copy into a resource root and `require('efx-ui')` |
| `dist/index.js` + module files | CommonJS folder with `.d.ts` declarations for TypeScript consumers |

For the modular form, copy `dist/` into `app/lib/efx-ui/` and require
`lib/efx-ui/index` from EFX scripts. For TypeScript in a normal bundler project,
import from `src/index` (or the built `dist/index.js`) and include
[`types/efx.d.ts`](types/efx.d.ts) for the ambient EFX API.

## Fonts

`loadFonts()` defaults to the Chakra Petch Regular/SemiBold files under
`fonts/`. To use other files:

```ts
const fonts = loadFonts({
  regular: 'fonts/MySans-Regular.ttf',
  semibold: 'fonts/MySans-SemiBold.ttf',
});
```

The kit bakes two logical atlases: regular 20 px and semibold 24 px. The
`Fonts` record aliases them as `tiny/small/body` and `medium/title/big`.

## Documentation

- [Getting started](docs/getting-started.md) — installation, resource layout,
  fonts, and the demo.
- [Guide](docs/guide.md) — frame model, input, layers, layout, widgets, and
  patterns.
- [API reference](docs/api.md) — every exported symbol and signature.
- [Architecture](docs/architecture.md) — module map, state ownership, and
  testing strategy.
- [Limitations](docs/limitations.md) — what is intentionally out of scope.

## Demo

The `examples/demo/main.js` screen is a complete second consumer using tabs,
search, chips, a slider, checkbox, buttons, an icon button, drag, toast, and a
modal layer.

```sh
npm install
npm run build:demo          # produces demo/ (main.js, efx-ui.js, fonts/)
EFX_PLAYER=/path/to/efx-player npm run demo:capture   # optional: docs/demo-preview.png
/path/to/efx-player demo    # run interactively
```

To build the GitHub Pages site locally, build the high-DPI EFX web player
(requires Emscripten 3.1.64 and a local `mode777/efx` clone), then assemble the
site:

```sh
source /path/to/emsdk/emsdk_env.sh
./scripts/build-efx-web.sh /path/to/efx v0.7.0 .tmp/efx-web
EFX_WEB_BUILD=.tmp/efx-web/build npm run build:site
npm run preview:site        # serves _site/ at http://localhost:8080
```

The screenshot at the top of this README is `docs/demo-preview.png`, captured
from the demo with EFX 0.7.

## Compatibility

- EFX 0.7+ (`setCamera2D`, `drawText`, `setClipRect`, keyboard/mouse APIs).
- CommonJS scripts (`require`/`module.exports`); no DOM, Node, or npm runtime
  dependencies.
- The kit's modules avoid directory-index runtime imports (`require('./text')`
  is rewritten to explicit `require('./text/index')`) so they resolve inside
  EFX resource roots.
- Built with TypeScript 5.9 targeting ES2020.

## Development

```sh
npm install
npm run typecheck
npm test          # builds dist/, then runs 84 Node tests with a fake EFX backend
npm run build     # dist/ modules + declarations + dist/efx-ui.js bundle
npm run build:demo
```

Tests cover hit testing, focus, pointer capture, layers, clipping, DPI text,
the text field, scroll/virtualization, chips, tabs, panels, sliders, icon
buttons, drag, modal, loading, and toast. They run without a rendering surface.

## License and credits

- `efx-ui` is MIT licensed; see [LICENSE](LICENSE).
- Chakra Petch is SIL Open Font License 1.1; see [`fonts/OFL.txt`](fonts/OFL.txt).
- The EFX ambient API declaration in [`types/efx.d.ts`](types/efx.d.ts) is from
  the [EFX](https://github.com/mode777/efx) project (MIT).

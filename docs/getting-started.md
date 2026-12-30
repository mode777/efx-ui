# Getting started

## Prerequisites

- The EFX player 0.7 or newer. The reference build runs on macOS ARM64; any
  EFX 0.7 runtime that exposes the documented script API works.
- Node 22+ and npm for development, tests, and building this repository. The
  runtime itself does not need Node or npm.

## Install from source

```sh
git clone <this-repo> efx-ui
cd efx-ui
npm install
npm run build
```

Build outputs:

| Path | Purpose |
| --- | --- |
| `dist/efx-ui.js` | Single-file CommonJS bundle (~39 KB), no external requires |
| `dist/index.js` and `dist/**/*.js` | Unbundled CommonJS modules |
| `dist/**/*.d.ts` | Type declarations for the modular build |

Both forms are generated; `dist/efx-ui.js` is also committed for direct use.

## Use the single-file bundle

Create an EFX resource root:

```text
my-app/
├── main.js
├── efx-ui.js
└── fonts/
    ├── ChakraPetch-Regular.ttf
    ├── ChakraPetch-SemiBold.ttf
    └── OFL.txt
```

Copy `dist/efx-ui.js` to `efx-ui.js`, copy `fonts/*` from this repository, and
write `main.js`:

```js
const { C, Ui, drawButton, drawText, loadFonts, rect, roundedRect } = require('efx-ui');

const ui = new Ui();
let fonts = null;

function update() {}

function render() {
  const dpi = efx.window.dpiScale > 0 ? efx.window.dpiScale : 1;
  const w = Math.max(320, Math.round((efx.window.width || 1024) / dpi));
  const h = Math.max(240, Math.round((efx.window.height || 600) / dpi));
  efx.graphics.setCamera2D({ frame: [w, h] });
  ui.beginFrame();
  if (!fonts) fonts = loadFonts();

  efx.graphics.setClearColor(C.bg);
  efx.graphics.drawRect(0, 0, w, h, { color: C.bg });

  const card = rect((w - 300) / 2, (h - 140) / 2, 300, 140);
  roundedRect(card, 12, C.panel, C.lineStrong, 1);
  drawText('Hello EFX', fonts.title, card.x + 20, card.y + 20, { color: C.text });
  drawButton(ui, 'hello', rect(card.x + 20, card.y + 84, card.w - 40, 34), 'Click me', {
    font: fonts.small,
  });
  ui.endFrame();
}

module.exports = { update, render };
```

Run it:

```sh
efx-player my-app
```

`require('efx-ui')` is a root-relative EFX module request. EFX resolves it to
`efx-ui.js` at the resource root (exact path first, then a `.js` fallback).
Relative requires such as `require('./efx-ui')` work too.

## Use the modular build

Copy `dist/` into the resource root as `lib/efx-ui/`:

```text
my-app/
├── main.js
├── fonts/
└── lib/
    └── efx-ui/
        ├── index.js
        ├── context.js
        ├── text/index.js
        ├── draw/shapes.js
        └── widgets/...
```

Then use:

```js
const ui = require('lib/efx-ui/index');
```

Import the internal modules with explicit file paths. EFX does **not** support
directory-index resolution (`require('./text')` fails; use
`require('./text/index')`). The kit already follows this rule internally.

For a TypeScript project using a normal bundler, add
[`types/efx.d.ts`](../types/efx.d.ts) to the compilation and import from
`src/index` (or the built `dist/index.js`). Do not bundle Node built-ins; the
kit uses none.

## Fonts

`loadFonts()` loads Chakra Petch from:

- `fonts/ChakraPetch-Regular.ttf`
- `fonts/ChakraPetch-SemiBold.ttf`

Override them with paths relative to the EFX resource root:

```js
const fonts = loadFonts({
  regular: 'fonts/Inter-Regular.ttf',
  semibold: 'fonts/Inter-SemiBold.ttf',
});
```

Two atlases are baked at startup: regular 20 px and semibold 24 px logical
size, multiplied by `efx.window.dpiScale`. Layout stays in logical pixels and
text is drawn at `1 / dpiScale`.

## Run the demo

```sh
npm run build:demo
efx-player demo
```

`build:demo` compiles the kit, copies `dist/efx-ui.js` to `demo/efx-ui.js`,
copies the fonts, and copies `examples/demo/main.js` to `demo/main.js`. The
demo uses only the public bundle (`require('efx-ui')`).

To refresh the documentation screenshot (requires an awake display for the
native player):

```sh
EFX_PLAYER=/path/to/efx-player npm run demo:capture
```

This writes `docs/demo-preview.png` at 640×480.

## GitHub Pages demo

The repository ships a GitHub Pages workflow (`.github/workflows/pages.yml`)
that checks out `mode777/efx` at tag `v0.7.0`, applies
`site-src/efx-web-high-dpi.patch` so Sokol's canvas backing matches
`devicePixelRatio`, builds `player_web` with Emscripten 3.1.64, bundles the
demo and fonts into `demo-assets.zip`, and publishes `_site/`:

- `index.html` — landing page with the live demo iframe
- `runner.html` — loads `player/player_web.js` with `__efx_assets` pointing at
  `demo-assets.zip`
- `demo-assets.zip` — `main.js`, `efx-ui.js`, and `fonts/`

To reproduce locally (Emscripten 3.1.64 activated, local EFX clone available):

```sh
./scripts/build-efx-web.sh /path/to/efx v0.7.0 .tmp/efx-web
EFX_WEB_BUILD=.tmp/efx-web/build npm run build:site
npm run preview:site
```

`build-efx-web.sh` exports the requested EFX ref with `git archive`, applies
the high-DPI patch in a temporary tree, and builds `player_web` there without
modifying your EFX checkout.

The web runner reads `demo-assets.zip` as its EFX resource root, so the demo's
`require('efx-ui')` and `loadFonts()` resolve inside the archive.

## Next steps

- Read the [guide](guide.md) for the frame model, input layering, and widgets.
- Browse the [API reference](api.md) for signatures.
- See [architecture](architecture.md) if you plan to contribute.

// DPI-aware text tests with a fake EFX graphics backend.

const test = require('node:test');
const assert = require('node:assert/strict');
const { createGraphics, installEfx, fakeFont } = require('./fake-efx.js');

const graphics = createGraphics();
const measureCalls = [];
const loadPaths = [];
graphics.loadFontData = (path) => {
  loadPaths.push(path);
  return { path, destroy() {} };
};
graphics.createFont = (data, size) => {
  const font = fakeFont(10);
  return {
    ...font,
    size,
    lineHeight: size * 1.2,
    measure(text, opts) {
      measureCalls.push(opts);
      return font.measure(text, opts);
    },
  };
};

installEfx({ window: { dpiScale: 2 }, graphics });

const ui = require('../dist/index.js');

test('fonts bake at device density and draw at 1/dpi', () => {
  const fonts = ui.loadFonts();
  assert.equal(fonts.body.size, 40);
  assert.equal(fonts.medium.size, 48);
  assert.equal(ui.uiTextScaleValue(), 0.5);
  assert.equal(ui.lineHeightFor(16), 32);
});

test('measureText and drawText apply the DPI text scale', () => {
  const fonts = ui.loadFonts();
  measureCalls.length = 0;

  const bounds = ui.measureText(fonts.body, 'abcd');
  assert.equal(bounds.width, 20);
  assert.equal(measureCalls[0].scale, 0.5);

  graphics.calls.length = 0;
  ui.drawText('abcd', fonts.body, 10, 20, { scale: 2 });
  const call = graphics.calls.find((entry) => entry.op === 'drawText');
  assert.ok(call);
  assert.equal(call.args[4].scale, 1);
});

test('font paths are configurable', () => {
  loadPaths.length = 0;
  const fonts = ui.loadFonts({
    regular: 'fonts/Custom-Regular.ttf',
    semibold: 'fonts/Custom-Bold.ttf',
  });
  assert.deepEqual(loadPaths, ['fonts/Custom-Regular.ttf', 'fonts/Custom-Bold.ttf']);
  assert.equal(fonts.body.size, 40);
});

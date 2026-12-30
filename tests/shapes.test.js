// Shape and icon recording tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();

test('roundedRect clamps the radius and emits 24 polygon points', () => {
  efx.graphics.calls.length = 0;
  ui.roundedRect(ui.rect(0, 0, 10, 10), 99, [1, 1, 1, 1], null);
  const call = efx.graphics.calls.find((entry) => entry.op === 'drawPolygon');
  assert.ok(call);
  assert.equal(call.args[0].length, 24);
  const xs = call.args[0].map((point) => point[0]);
  const ys = call.args[0].map((point) => point[1]);
  assert.equal(Math.min(...xs), 0);
  assert.equal(Math.max(...xs), 10);
  assert.equal(Math.min(...ys), 0);
  assert.equal(Math.max(...ys), 10);
});

test('roundedRect with no radius uses plain rectangles', () => {
  efx.graphics.calls.length = 0;
  ui.roundedRect(ui.rect(1, 2, 3, 4), 0, [1, 0, 0, 1], [0, 1, 0, 1]);
  const rects = efx.graphics.calls.filter((entry) => entry.op === 'drawRect');
  assert.equal(rects.length, 2);
  assert.deepEqual(rects[0].args[4].color, [1, 0, 0, 1]);
  assert.equal(rects[1].args[4].mode, 'line');
});

test('drawScrollbar is invisible when content fits and draws two polygons otherwise', () => {
  efx.graphics.calls.length = 0;
  ui.drawScrollbar(ui.rect(0, 0, 4, 100), 0, 100, 100);
  assert.equal(efx.graphics.calls.length, 0);

  efx.graphics.calls.length = 0;
  ui.drawScrollbar(ui.rect(0, 0, 4, 100), 50, 400, 100);
  assert.equal(
    efx.graphics.calls.filter((entry) => entry.op === 'drawPolygon').length,
    2,
  );
});

test('drawBadge draws a rounded fill and centered text', () => {
  efx.graphics.calls.length = 0;
  ui.drawBadge(ui.rect(0, 0, 60, 18), 'Mixamo', font, [1, 1, 1, 1], [0, 0, 0, 1]);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawPolygon'));
  const text = efx.graphics.calls.find((entry) => entry.op === 'drawText');
  assert.equal(text.args[0], 'Mixamo');
  assert.equal(text.args[4].align, 'center');
  assert.equal(text.args[4].valign, 'middle');
});

test('drawPill draws a rounded fill and left-aligned label', () => {
  efx.graphics.calls.length = 0;
  ui.drawPill(ui.rect(10, 20, 200, 26), '97 characters', font);
  const shape = efx.graphics.calls.find((entry) => entry.op === 'drawPolygon');
  assert.ok(shape);
  const text = efx.graphics.calls.find((entry) => entry.op === 'drawText');
  assert.equal(text.args[0], '97 characters');
  assert.equal(text.args[2], 19);
  assert.equal(text.args[3], 23);
  assert.deepEqual(text.args[4].color, ui.C.muted);
});

test('primitive line helpers draw single-pixel rects', () => {
  efx.graphics.calls.length = 0;
  ui.drawHLine(1, 2, 30, [1, 1, 1, 1]);
  ui.drawVLine(3, 4, 40, [1, 1, 1, 1]);
  const rects = efx.graphics.calls.filter((entry) => entry.op === 'drawRect');
  assert.equal(rects.length, 2);
  assert.deepEqual(rects[0].args.slice(0, 4), [1, 2, 30, 1]);
  assert.deepEqual(rects[1].args.slice(0, 4), [3, 4, 1, 40]);
});

test('icons emit their expected primitive kinds', () => {
  efx.graphics.calls.length = 0;
  ui.drawPlayIcon(ui.rect(0, 0, 20, 20), [1, 1, 1, 1]);
  assert.equal(efx.graphics.calls.filter((entry) => entry.op === 'drawPolygon').length, 1);

  efx.graphics.calls.length = 0;
  ui.drawPauseIcon(ui.rect(0, 0, 20, 20), [1, 1, 1, 1]);
  assert.equal(efx.graphics.calls.filter((entry) => entry.op === 'drawRect').length, 2);

  efx.graphics.calls.length = 0;
  ui.drawChevron(ui.rect(0, 0, 20, 20), 1, [1, 1, 1, 1]);
  assert.equal(efx.graphics.calls.filter((entry) => entry.op === 'drawLine').length, 1);

  efx.graphics.calls.length = 0;
  ui.drawRestartIcon(ui.rect(0, 0, 20, 20), [1, 1, 1, 1]);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawLine'));
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawPolygon'));

  efx.graphics.calls.length = 0;
  ui.drawSearchIcon(10, 10, 5, [1, 1, 1, 1]);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawCircle'));
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawLine'));

  efx.graphics.calls.length = 0;
  ui.drawCheckIcon(ui.rect(0, 0, 16, 16), [1, 1, 1, 1]);
  assert.equal(efx.graphics.calls.filter((entry) => entry.op === 'drawLine').length, 1);

  efx.graphics.calls.length = 0;
  ui.drawCloseIcon(ui.rect(0, 0, 16, 16), [1, 1, 1, 1]);
  assert.equal(efx.graphics.calls.filter((entry) => entry.op === 'drawLine').length, 2);
});

test('arcPoints returns one point per segment plus the endpoint', () => {
  const points = ui.arcPoints(0, 0, 10, 0, Math.PI, 8);
  assert.equal(points.length, 9);
  assert.ok(Math.abs(points[0][0] - 10) < 1e-9);
  assert.ok(Math.abs(points[8][0] + 10) < 1e-9);
});

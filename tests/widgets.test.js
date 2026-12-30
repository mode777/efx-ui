// Widget tests with a recording graphics backend.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();

function firstPolygonColor() {
  const call = efx.graphics.calls.find((entry) => entry.op === 'drawPolygon');
  return call ? call.args[1].color : null;
}

test('paintButton resolves selected > pressed > hover > default fills', () => {
  const r = ui.rect(0, 0, 100, 30);
  const style = {
    fill: [1, 0, 0, 1],
    hoverFill: [0, 1, 0, 1],
    pressFill: [0, 0, 1, 1],
    selectedFill: [1, 1, 0, 1],
    radius: 8,
  };

  efx.graphics.calls.length = 0;
  ui.paintButton(r, null, font, style, true, true, false);
  assert.deepEqual(firstPolygonColor(), [0, 0, 1, 1]);

  efx.graphics.calls.length = 0;
  ui.paintButton(r, null, font, style, true, true, true);
  assert.deepEqual(firstPolygonColor(), [1, 1, 0, 1]);
});

test('drawButton returns true on press, registers the ID, and draws a label', () => {
  const ctx = new ui.Ui();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 5, my: 5, pressed: true, down: true }));
  const clicked = ui.drawButton(ctx, 'test-button', ui.rect(0, 0, 100, 30), 'Click', {
    font,
  });
  assert.equal(clicked, true);
  assert.equal(ctx.activeId, 'test-button');
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawText' && entry.args[0] === 'Click'));
});

test('drawButton does not activate when disabled', () => {
  const ctx = new ui.Ui();
  ctx.enabled = false;
  ctx.beginFrame(snapshot({ mx: 5, my: 5, pressed: true, down: true }));
  assert.equal(ui.drawButton(ctx, 'disabled', ui.rect(0, 0, 100, 30), 'Click', { font }), false);
  assert.equal(ctx.activeId, null);
});

test('drawCheckbox draws a 16px box and reports a click', () => {
  const ctx = new ui.Ui();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 5, my: 5, pressed: true, down: true }));
  const clicked = ui.drawCheckbox(ctx, 'check', ui.rect(0, 0, 120, 30), false, 'Loop', font);
  assert.equal(clicked, true);
  assert.equal(ctx.activeId, 'check');

  const box = efx.graphics.calls.find((entry) => entry.op === 'drawPolygon');
  assert.ok(box);
  const xs = box.args[0].map((point) => point[0]);
  const ys = box.args[0].map((point) => point[1]);
  assert.equal(Math.max(...xs) - Math.min(...xs), 16);
  assert.equal(Math.max(...ys) - Math.min(...ys), 16);
});

test('checked checkbox draws the check icon; unchecked does not', () => {
  const checked = new ui.Ui();
  efx.graphics.calls.length = 0;
  checked.beginFrame(snapshot({ mx: 5, my: 5 }));
  ui.drawCheckbox(checked, 'checked', ui.rect(0, 0, 120, 30), true, 'Loop', font);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawLine'));

  const unchecked = new ui.Ui();
  efx.graphics.calls.length = 0;
  unchecked.beginFrame(snapshot({ mx: 5, my: 5 }));
  ui.drawCheckbox(unchecked, 'unchecked', ui.rect(0, 0, 120, 30), false, 'Loop', font);
  assert.equal(efx.graphics.calls.some((entry) => entry.op === 'drawLine'), false);
});

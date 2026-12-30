// Slider interaction tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot } = require('./fake-efx.js');

installEfx();
const track = ui.rect(0, 48, 100, 4);

test('pressing and dragging a slider updates and captures the pointer', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 25, my: 50, pressed: true, down: true }));
  const first = ui.slider(ctx, 'timeline', track, 0);
  assert.equal(first.value, 0.25);
  assert.equal(first.changed, true);
  assert.equal(first.dragging, true);
  assert.equal(ctx.captureId, 'timeline');

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 75, my: 50, down: true }));
  const second = ui.slider(ctx, 'timeline', track, first.value);
  assert.equal(second.value, 0.75);
  assert.equal(second.changed, true);
  assert.equal(second.dragging, true);

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 75, my: 50, released: true }));
  const end = ui.slider(ctx, 'timeline', track, second.value);
  assert.equal(end.dragging, false);
  assert.equal(end.changed, false);
  assert.equal(ctx.captureId, null);
});

test('slider values clamp at both ends', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 1, my: 50, pressed: true, down: true }));
  ui.slider(ctx, 'timeline', track, 0.5);
  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: -20, my: 50, down: true }));
  assert.equal(ui.slider(ctx, 'timeline', track, 0.01).value, 0);
  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 99, my: 50, pressed: true, down: true }));
  ui.slider(ctx, 'timeline', track, 0);
  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 200, my: 50, down: true }));
  assert.equal(ui.slider(ctx, 'timeline', track, 0.99).value, 1);
});

test('a slider ignores input while base input is blocked', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 25, my: 50, pressed: true, down: true }));
  ctx.setBaseInputEnabled(false);
  const result = ui.slider(ctx, 'timeline', track, 0.5);
  assert.equal(result.value, 0.5);
  assert.equal(result.dragging, false);
  assert.equal(ctx.captureId, null);
});

test('a disabled slider ignores input', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 25, my: 50, pressed: true, down: true }));
  const result = ui.slider(ctx, 'timeline', track, 0.5, { disabled: true });
  assert.equal(result.value, 0.5);
  assert.equal(result.changed, false);
  assert.equal(result.dragging, false);
  assert.equal(ctx.captureId, null);
});

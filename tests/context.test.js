// Interaction-context tests: hit testing, focus, capture, layers, and clips.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot } = require('./fake-efx.js');

const efx = installEfx();
const box = ui.rect(0, 0, 100, 100);

test('hover is exclusive on the right and bottom edges', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 0, my: 0 }));
  assert.equal(ctx.hover(box, 'a'), true);
  assert.equal(ctx.hotId, 'a');

  ctx.beginFrame(snapshot({ mx: 100, my: 50 }));
  assert.equal(ctx.hover(box, 'b'), false);
  assert.equal(ctx.hotId, null);

  ctx.beginFrame(snapshot({ mx: 99.9, my: 99.9 }));
  assert.equal(ctx.hover(box, 'c'), true);
});

test('press sets hitAny and active IDs; outside presses do not', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  assert.equal(ctx.press(box, 'target'), true);
  assert.equal(ctx.hitAny, true);
  assert.equal(ctx.activeId, 'target');

  const other = new ui.Ui();
  other.beginFrame(snapshot({ mx: 200, my: 200, pressed: true, down: true }));
  assert.equal(other.press(box, 'target'), false);
  assert.equal(other.hitAny, false);
  assert.equal(other.activeId, null);
});

test('button returns true on the press edge only and clears focus', () => {
  const ctx = new ui.Ui();
  ctx.focus('field');
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  assert.equal(ctx.button(box, 'btn'), true);
  assert.equal(ctx.focusId, null);
  assert.equal(ctx.keyboardCaptured, false);

  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: false, down: true }));
  assert.equal(ctx.button(box, 'btn'), false);
});

test('disabled context blocks hover, press, and button', () => {
  const ctx = new ui.Ui();
  ctx.enabled = false;
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  assert.equal(ctx.hover(box), false);
  assert.equal(ctx.press(box), false);
  assert.equal(ctx.button(box), false);
});

test('focus is set explicitly and cleared by an outside press at endFrame', () => {
  const ctx = new ui.Ui();
  ctx.focus('field');
  assert.equal(ctx.focused('field'), true);
  assert.equal(ctx.keyboardCaptured, true);

  ctx.beginFrame(snapshot({ mx: 200, my: 200, pressed: true, down: true }));
  ctx.endFrame();
  assert.equal(ctx.focusId, null);
  assert.equal(ctx.keyboardCaptured, false);

  ctx.focus('field');
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  assert.equal(ctx.button(box, 'btn'), true);
  ctx.endFrame();
  assert.equal(ctx.focusId, null);
});

test('release clears active and captured IDs', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  ctx.press(box, 'drag');
  ctx.beginCapture('drag');
  assert.equal(ctx.isCaptured('drag'), true);
  assert.equal(ctx.activeId, 'drag');

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 30, my: 30, released: true }));
  ctx.endFrame();
  assert.equal(ctx.activeId, null);
  assert.equal(ctx.captureId, null);
});

test('blocking layers suppress lower input on the following frame', () => {
  const ctx = new ui.Ui();
  const modal = ui.rect(0, 0, 100, 100);
  const lower = ui.rect(0, 0, 50, 50);

  // Frame 1: register the blocking region.
  ctx.beginFrame(snapshot({ mx: 10, my: 10 }));
  ctx.beginLayer('modal', { blocking: true, blockRect: modal });
  assert.equal(ctx.hover(modal), true);
  ctx.endLayer();
  ctx.endFrame();

  // Frame 2: no layer open, so the pointer is inside a blocking region.
  ctx.beginFrame(snapshot({ mx: 10, my: 10 }));
  assert.equal(ctx.inputBlocked, true);
  assert.equal(ctx.hover(lower), false);

  // The modal's own layer is allowed to receive input.
  ctx.beginLayer('modal', { blocking: true, blockRect: modal });
  assert.equal(ctx.hover(modal), true);
  ctx.endLayer();
  ctx.endFrame();
});

test('clip stack intersects and restores EFX clips', () => {
  const ctx = new ui.Ui();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot());

  ctx.pushClip(ui.rect(0, 0, 100, 100));
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 0, y: 0, w: 100, h: 100 });

  ctx.pushClip(ui.rect(50, 50, 100, 100));
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 50, y: 50, w: 50, h: 50 });

  ctx.pushClip(ui.rect(200, 200, 10, 10));
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 200, y: 200, w: 0, h: 0 });

  ctx.popClip();
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 50, y: 50, w: 50, h: 50 });

  ctx.popClip();
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 0, y: 0, w: 100, h: 100 });

  ctx.popClip();
  assert.equal(efx.graphics.calls.at(-1).args[0], null);
});

test('input snapshots are copied into the context', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 12, my: 34, wheelY: -2, time: 5 }));
  assert.equal(ctx.mx, 12);
  assert.equal(ctx.my, 34);
  assert.equal(ctx.wheelY, -2);
  assert.equal(ctx.time, 5);
});

test('base input off blocks lower widgets and an interactive layer restores input', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  ctx.setBaseInputEnabled(false);
  assert.equal(ctx.canInteract, false);
  assert.equal(ctx.hover(box), false);
  assert.equal(ctx.press(box), false);

  ctx.beginLayer('modal', { blocking: true, interactive: true });
  assert.equal(ctx.canInteract, true);
  assert.equal(ctx.hover(box), true);
  assert.equal(ctx.press(box, 'modal-widget'), true);
  ctx.endLayer();

  assert.equal(ctx.canInteract, false);
  assert.equal(ctx.hover(box), false);
});

test('beginFrame resets base input to enabled', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot());
  ctx.setBaseInputEnabled(false);
  assert.equal(ctx.canInteract, false);
  ctx.beginFrame(snapshot());
  assert.equal(ctx.canInteract, true);
});

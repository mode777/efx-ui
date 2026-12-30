// Modal, loading, and toast tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();
const screen = ui.rect(0, 0, 640, 480);

function modalConfig(bodyCalls) {
  return {
    id: 'info',
    title: 'How this lab works',
    titleFont: font,
    closeFont: font,
    width: 620,
    height: 460,
    body: (card) => bodyCalls.push(card),
  };
}

test('clicking the backdrop closes the modal without drawing the body', () => {
  const ctx = new ui.Ui();
  const body = [];
  ctx.beginFrame(snapshot({ mx: 0, my: 0, pressed: true, down: true }));
  assert.equal(ui.drawModal(ctx, screen, modalConfig(body)), true);
  assert.equal(body.length, 0);
});

test('clicking inside the card keeps it open and draws the body', () => {
  const ctx = new ui.Ui();
  const body = [];
  ctx.beginFrame(snapshot({ mx: 320, my: 240, pressed: true, down: true }));
  assert.equal(ui.drawModal(ctx, screen, modalConfig(body)), false);
  assert.equal(body.length, 1);
  assert.deepEqual(body[0], { x: 16, y: 16, w: 608, h: 448 });
});

test('the close button closes the modal and still draws the body', () => {
  const ctx = new ui.Ui();
  const body = [];
  ctx.beginFrame(snapshot({ mx: 589, my: 45, pressed: true, down: true }));
  assert.equal(ui.drawModal(ctx, screen, modalConfig(body)), true);
  assert.equal(body.length, 1);
});

test('loading draws the backdrop, spinner, and both text lines', () => {
  efx.graphics.calls.length = 0;
  ui.drawLoading(screen, {
    title: 'Loading animation bank',
    detail: 'mixamo_01 - Mixamo',
    titleFont: font,
    detailFont: font,
    time: 1,
  });
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawLine'));
  const texts = efx.graphics.calls.filter((entry) => entry.op === 'drawText');
  assert.equal(texts.length, 2);
  assert.equal(texts[0].args[0], 'Loading animation bank');
  assert.equal(texts[1].args[0], 'mixamo_01 - Mixamo');
});

test('a live toast draws and an expired toast does not', () => {
  efx.graphics.calls.length = 0;
  const live = ui.drawToast({
    message: 'Could not load the bank',
    error: true,
    until: 10,
    now: 5,
    font,
    screenWidth: 640,
    top: 56,
  });
  assert.equal(live, true);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawText'));

  efx.graphics.calls.length = 0;
  const expired = ui.drawToast({
    message: 'Could not load the bank',
    error: true,
    until: 10,
    now: 11,
    font,
    screenWidth: 640,
    top: 56,
  });
  assert.equal(expired, false);
  assert.equal(efx.graphics.calls.length, 0);
});

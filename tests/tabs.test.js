// Tab bar tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();

const items = [
  { id: 'characters', label: 'Characters' },
  { id: 'animations', label: 'Animations' },
];

test('clicking a tab selects it and updates the underline immediately', () => {
  const ctx = new ui.Ui();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 150, my: 20, pressed: true, down: true }));
  let selected = '';
  const active = ui.drawTabs(ctx, ui.rect(0, 0, 200, 46), items, 'characters', font, (id) => {
    selected = id;
  });
  assert.equal(active, 'animations');
  assert.equal(selected, 'animations');

  const underline = efx.graphics.calls
    .filter((entry) => entry.op === 'drawRect')
    .some((entry) => entry.args[4].color[0] === ui.C.accent[0] && entry.args[3] === 1);
  assert.equal(underline, true);
});

test('clicking outside keeps the selected tab and does not call back', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 500, my: 500 }));
  let selected = '';
  const active = ui.drawTabs(ctx, ui.rect(0, 0, 200, 46), items, 'characters', font, (id) => {
    selected = id;
  });
  assert.equal(active, 'characters');
  assert.equal(selected, '');
});

test('the active tab is drawn with an accent underline', () => {
  const ctx = new ui.Ui();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 500, my: 500 }));
  ui.drawTabs(ctx, ui.rect(0, 0, 200, 46), items, 'animations', font);
  const underline = efx.graphics.calls.find(
    (entry) =>
      entry.op === 'drawRect' &&
      entry.args[3] === 1 &&
      entry.args[4].color[0] === ui.C.accent[0],
  );
  assert.ok(underline);
  assert.equal(underline.args[0], 107);
  assert.equal(underline.args[2], 86);
});

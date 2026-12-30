// Chip layout and hit-testing tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();

test('chips wrap inside the available width', () => {
  const laidOut = ui.layoutChips(
    [
      { key: 'a', label: 'aa' },
      { key: 'b', label: 'bbb' },
      { key: 'c', label: 'cccc' },
    ],
    0,
    0,
    80,
    font,
  );
  assert.equal(laidOut.height, 108);
  assert.deepEqual(laidOut.items[0].r, { x: 0, y: 0, w: 34, h: 32 });
  assert.deepEqual(laidOut.items[1].r, { x: 0, y: 38, w: 44, h: 32 });
  assert.deepEqual(laidOut.items[2].r, { x: 0, y: 76, w: 54, h: 32 });
});

test('chips stay on one row when they fit', () => {
  const laidOut = ui.layoutChips(
    [
      { key: 'a', label: 'aa' },
      { key: 'b', label: 'bbb' },
    ],
    10,
    20,
    200,
    font,
  );
  assert.equal(laidOut.height, 32);
  assert.deepEqual(laidOut.items[0].r, { x: 10, y: 20, w: 34, h: 32 });
  assert.deepEqual(laidOut.items[1].r, { x: 50, y: 20, w: 44, h: 32 });
});

test('drawChips returns the clicked key and draws a selected fill', () => {
  const ctx = new ui.Ui();
  const laidOut = ui.layoutChips(
    [
      { key: 'all', label: 'All' },
      { key: 'city', label: 'City' },
    ],
    0,
    0,
    200,
    font,
  );
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  let selected = '';
  const clicked = ui.drawChips(ctx, laidOut.items, 'city', font, (key) => {
    selected = key;
  });
  assert.equal(clicked, 'all');
  assert.equal(selected, 'all');

  const selectedFill = efx.graphics.calls.some(
    (entry) =>
      entry.op === 'drawPolygon' &&
      entry.args[1].color[0] === ui.C.accent[0] &&
      entry.args[1].color[1] === ui.C.accent[1] &&
      entry.args[1].color[2] === ui.C.accent[2],
  );
  assert.equal(selectedFill, true);
});

test('drawChips returns null when nothing is clicked', () => {
  const ctx = new ui.Ui();
  const laidOut = ui.layoutChips([{ key: 'all', label: 'All' }], 0, 0, 200, font);
  ctx.beginFrame(snapshot({ mx: 300, my: 300 }));
  assert.equal(ui.drawChips(ctx, laidOut.items, 'all', font), null);
});

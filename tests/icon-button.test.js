// Icon button tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

installEfx();
const font = fakeFont();

test('iconButton clicks and passes the hover color to the icon painter', () => {
  const ctx = new ui.Ui();
  const colors = [];
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  const clicked = ui.iconButton(ctx, 'play', ui.rect(0, 0, 40, 40), {
    font,
    style: { fill: ui.C.card, radius: 7 },
    color: ui.C.muted,
    hoverColor: ui.C.text,
    draw: (_r, color) => colors.push(color),
  });
  assert.equal(clicked, true);
  assert.deepEqual(colors, [ui.C.text]);
  assert.equal(ctx.activeId, 'play');
});

test('onClick runs before the icon is painted', () => {
  const ctx = new ui.Ui();
  const order = [];
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  ui.iconButton(ctx, 'toggle', ui.rect(0, 0, 40, 40), {
    font,
    style: { fill: ui.C.card },
    onClick: () => order.push('click'),
    draw: () => order.push('draw'),
  });
  assert.deepEqual(order, ['click', 'draw']);
});

test('a disabled icon button does not click', () => {
  const ctx = new ui.Ui();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, pressed: true, down: true }));
  const clicked = ui.iconButton(ctx, 'play', ui.rect(0, 0, 40, 40), {
    font,
    style: { fill: ui.C.card },
    disabled: true,
    draw: () => {},
  });
  assert.equal(clicked, false);
  assert.equal(ctx.activeId, null);
});

// Scroll container tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot } = require('./fake-efx.js');

const efx = installEfx();

test('wheel scrolling updates and clamps the offset', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -2 }));
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
    wheelStep: 52,
  });
  assert.equal(view.offset, 104);
  assert.equal(view.maxScroll, 300);
  assert.equal(ctx.wheelY, 0);
  view.end();

  ctx.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -10 }));
  const bottom = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
    wheelStep: 52,
  });
  assert.equal(bottom.offset, 300);
  bottom.end();
});

test('the offset clamps when content shrinks', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -10 }));
  scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), { contentHeight: 400 }).end();

  ctx.beginFrame(snapshot());
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 50,
  });
  assert.equal(view.offset, 0);
  view.end();
});

test('wheel is ignored outside the viewport', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 300, my: 300, wheelY: -2 }));
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.equal(view.offset, 0);
  assert.equal(ctx.wheelY, -2);
  view.end();
});

test('virtualization returns a bounded range with overscan', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 10, my: 10 }));
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 1000,
  });
  const range = view.visibleRange(50, 20);
  assert.equal(range.start, 0);
  assert.equal(range.end, 3);
  view.end();

  const ctx2 = new ui.Ui();
  ctx2.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -5 }));
  const scrolled = scroll.begin(ctx2, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 1000,
    wheelStep: 50,
  });
  assert.equal(scrolled.offset, 250);
  assert.deepEqual(scrolled.visibleRange(50, 20), { start: 4, end: 8 });
  assert.equal(scrolled.rowTop(5, 50), 5 * 50 - 250);
  scrolled.end();
});

test('hit testing is clipped to the viewport', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  const row = ui.rect(10, 10, 80, 20);
  ctx.beginFrame(snapshot({ mx: 15, my: 15 }));
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.equal(view.hover(row), true);

  ctx.beginFrame(snapshot({ mx: 150, my: 150 }));
  const outside = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.equal(outside.hover(row), false);
  outside.end();
});

test('begin/end apply and restore the clip, and draw a scrollbar when needed', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 10, my: 10 }));
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.deepEqual(efx.graphics.calls.at(-1).args[0], { x: 0, y: 0, w: 100, h: 100 });
  view.end();
  assert.equal(efx.graphics.calls.at(-3).args[0], null);
  assert.equal(
    efx.graphics.calls.filter((entry) => entry.op === 'drawPolygon').length,
    2,
  );
});

test('blocked base input leaves the wheel for the overlay', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -2 }));
  ctx.setBaseInputEnabled(false);
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.equal(view.offset, 0);
  assert.equal(ctx.wheelY, -2);
  view.end();
});

test('reset returns the offset to the top', () => {
  const ctx = new ui.Ui();
  const scroll = new ui.ScrollView();
  ctx.beginFrame(snapshot({ mx: 10, my: 10, wheelY: -5 }));
  scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), { contentHeight: 400 }).end();
  scroll.reset('list');
  ctx.beginFrame(snapshot());
  const view = scroll.begin(ctx, 'list', ui.rect(0, 0, 100, 100), {
    contentHeight: 400,
  });
  assert.equal(view.offset, 0);
  view.end();
});

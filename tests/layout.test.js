// Stack layout tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');

test('row takes items left-to-right and leaves the remainder', () => {
  const stack = ui.row(ui.rect(0, 0, 100, 50), { pad: 5, gap: 10 });
  assert.deepEqual(stack.take(20), { x: 5, y: 5, w: 20, h: 40 });
  assert.deepEqual(stack.takeRemaining(), { x: 35, y: 5, w: 60, h: 40 });
  assert.equal(stack.remaining, 0);
});

test('column takes items top-to-bottom and leaves the remainder', () => {
  const stack = ui.column(ui.rect(0, 0, 100, 100), { pad: 5, gap: 10 });
  assert.deepEqual(stack.take(20), { x: 5, y: 5, w: 90, h: 20 });
  assert.deepEqual(stack.take(30), { x: 5, y: 35, w: 90, h: 30 });
  assert.deepEqual(stack.takeRemaining(), { x: 5, y: 75, w: 90, h: 20 });
});

test('take clamps to the remaining space and never goes negative', () => {
  const stack = ui.row(ui.rect(0, 0, 50, 20));
  assert.deepEqual(stack.take(100), { x: 0, y: 0, w: 50, h: 20 });
  assert.equal(stack.remaining, 0);
  assert.deepEqual(stack.take(10), { x: 50, y: 0, w: 0, h: 20 });
});

test('zero-size items do not add a gap', () => {
  const stack = ui.row(ui.rect(0, 0, 100, 20), { gap: 8 });
  stack.take(0);
  assert.deepEqual(stack.take(10), { x: 0, y: 0, w: 10, h: 20 });
});

test('alignRect centers, starts, and ends inside the cross axis', () => {
  const outer = ui.rect(10, 20, 200, 60);
  assert.deepEqual(ui.alignRect(outer, 30, 'vertical', 'start'), {
    x: 10, y: 20, w: 200, h: 30,
  });
  assert.deepEqual(ui.alignRect(outer, 30, 'vertical', 'center'), {
    x: 10, y: 35, w: 200, h: 30,
  });
  assert.deepEqual(ui.alignRect(outer, 30, 'vertical', 'end'), {
    x: 10, y: 50, w: 200, h: 30,
  });
  assert.deepEqual(ui.alignRect(outer, 50, 'horizontal', 'end'), {
    x: 160, y: 20, w: 50, h: 60,
  });
});

test('alignRect clamps oversized requests', () => {
  const outer = ui.rect(0, 0, 20, 10);
  assert.deepEqual(ui.alignRect(outer, 100, 'vertical', 'center'), {
    x: 0, y: 0, w: 20, h: 10,
  });
  assert.deepEqual(ui.alignRect(outer, 100, 'horizontal', 'center'), {
    x: 0, y: 0, w: 20, h: 10,
  });
});

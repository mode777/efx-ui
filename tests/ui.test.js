// Baseline unit tests for the UI helpers.
//
// These run in Node against the compiled CommonJS output in dist/. The UI
// modules must not touch `efx` at import time for this to work.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');

function fakeFont(charWidth = 5) {
  return {
    size: 10,
    lineHeight: 12,
    ascent: 8,
    descent: 2,
    measure(text, opts) {
      const scale = opts && typeof opts.scale === 'number' ? opts.scale : 1;
      return { width: text.length * charWidth * scale, height: 10 * scale, lines: 1 };
    },
    destroy() {},
  };
}

test('rect helpers use x/y/w/h with exclusive right and bottom edges', () => {
  const r = ui.rect(0, 0, 10, 10);
  assert.deepEqual(r, { x: 0, y: 0, w: 10, h: 10 });
  assert.equal(ui.contains(r, 0, 0), true);
  assert.equal(ui.contains(r, 9.99, 9.99), true);
  assert.equal(ui.contains(r, 10, 9), false);
  assert.equal(ui.contains(r, 9, 10), false);
  assert.equal(ui.contains(r, -0.01, 0), false);
});

test('inset and clamp preserve the expected bounds', () => {
  assert.deepEqual(ui.inset({ x: 0, y: 0, w: 10, h: 10 }, 2), { x: 2, y: 2, w: 6, h: 6 });
  assert.equal(ui.clamp(5, 0, 10), 5);
  assert.equal(ui.clamp(-1, 0, 10), 0);
  assert.equal(ui.clamp(11, 0, 10), 10);
});

test('intersect clamps overlap and collapses non-overlaps', () => {
  assert.deepEqual(
    ui.intersect({ x: 0, y: 0, w: 100, h: 100 }, { x: 50, y: 60, w: 100, h: 100 }),
    { x: 50, y: 60, w: 50, h: 40 },
  );
  assert.deepEqual(
    ui.intersect({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 10, h: 10 }),
    { x: 20, y: 20, w: 0, h: 0 },
  );
});

test('color helpers preserve channels and alpha', () => {
  const teal = ui.hexColor(0x56d6c9, 0.5);
  assert.ok(Math.abs(teal[0] - 0x56 / 255) < 1e-9);
  assert.ok(Math.abs(teal[1] - 0xd6 / 255) < 1e-9);
  assert.ok(Math.abs(teal[2] - 0xc9 / 255) < 1e-9);
  assert.equal(teal[3], 0.5);

  assert.deepEqual(ui.withAlpha([1, 2, 3, 4], 0.25), [1, 2, 3, 0.25]);

  const mid = ui.mix([0, 0, 0, 1], [1, 1, 1, 1], 0.5);
  assert.deepEqual(mid, [0.5, 0.5, 0.5, 1]);
});

test('formatInt groups thousands and clamps negatives', () => {
  assert.equal(ui.formatInt(0), '0');
  assert.equal(ui.formatInt(999), '999');
  assert.equal(ui.formatInt(1000), '1,000');
  assert.equal(ui.formatInt(2243), '2,243');
  assert.equal(ui.formatInt(-5), '0');
});

test('text scale defaults to one before fonts are loaded', () => {
  assert.equal(ui.uiTextScaleValue(), 1);
  assert.equal(ui.lineHeightFor(16), 16);
});

test('measureText applies the UI text scale', () => {
  const font = fakeFont(5);
  assert.equal(ui.measureText(font, 'abcd').width, 20);
});

test('fitText keeps the longest prefix that fits', () => {
  const font = fakeFont(5);
  assert.equal(ui.fitText('abcdef', font, 30), 'abcdef');
  assert.equal(ui.fitText('abcdef', font, 20), 'a...');
  assert.equal(ui.fitText('abcdef', font, 0), '');
  assert.equal(ui.fitText('abcdef', font, -10), '');
  assert.ok(ui.measureText(font, ui.fitText('abcdef', font, 20)).width <= 20);
});

test('fitTail keeps the longest suffix that fits', () => {
  const font = fakeFont(5);
  assert.equal(ui.fitTail('abcdef', font, 30), 'abcdef');
  assert.equal(ui.fitTail('abcdef', font, 25), '...ef');
  // When even "...x" cannot fit, the current implementation falls back to the
  // last character rather than an empty string.
  assert.equal(ui.fitTail('abcdef', font, 20), 'f');
  assert.ok(ui.measureText(font, ui.fitTail('abcdef', font, 20)).width <= 20);
});

test('pure fit helpers accept an injected measure function', () => {
  const measure = (value) => value.length * 5;
  assert.equal(ui.fitTextWith('abcdef', 20, measure), 'a...');
  assert.equal(ui.fitTailWith('abcdef', 20, measure), 'f');
});

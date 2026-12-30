// Text field interaction tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

const efx = installEfx();
const font = fakeFont();

function makeField() {
  const ctx = new ui.Ui();
  const input = new ui.TextInput();
  let value = '';
  const changes = [];
  const opts = {
    placeholder: 'Search...',
    font,
    maxLength: 4,
    onChange(next) {
      value = next;
      changes.push(next);
    },
  };
  ctx.beginFrame(snapshot({ mx: 5, my: 5, pressed: true, down: true, time: 0 }));
  const focused = input.draw(ctx, 'search', ui.rect(0, 0, 200, 44), value, opts);
  return { ctx, input, opts, changes, focused, getValue: () => value };
}

test('pressing a field focuses it and returns true', () => {
  const { ctx, focused } = makeField();
  assert.equal(focused, true);
  assert.equal(ctx.focusId, 'search');
  assert.equal(ctx.keyboardCaptured, true);
});

test('character events append through onChange until maxLength', () => {
  const { ctx, input, changes, getValue } = makeField();
  assert.equal(input.handleChar(ctx, 'a'), true);
  assert.equal(input.handleChar(ctx, 'b'), true);
  assert.equal(input.handleChar(ctx, 'c'), true);
  assert.equal(input.handleChar(ctx, 'd'), true);
  assert.equal(input.handleChar(ctx, 'e'), false);
  assert.equal(getValue(), 'abcd');
  assert.deepEqual(changes, ['a', 'ab', 'abc', 'abcd']);
});

test('newlines, tabs, and empty characters are ignored', () => {
  const { ctx, input, changes } = makeField();
  assert.equal(input.handleChar(ctx, '\n'), false);
  assert.equal(input.handleChar(ctx, '\r'), false);
  assert.equal(input.handleChar(ctx, '\t'), false);
  assert.equal(input.handleChar(ctx, ''), false);
  assert.deepEqual(changes, []);
});

test('backspace deletes one character and then repeats while held', () => {
  installEfx({ keyboard: { isDown: (key) => key === 'backspace' } });
  const { ctx, input, getValue } = makeField();
  input.handleChar(ctx, 'a');
  input.handleChar(ctx, 'b');
  input.handleChar(ctx, 'c');
  assert.equal(getValue(), 'abc');

  input.update(ctx, 0.016);
  assert.equal(getValue(), 'ab');
  input.update(ctx, 0.016);
  assert.equal(getValue(), 'ab');
  input.update(ctx, 0.4);
  assert.ok(getValue().length < 2);
});

test('a blocked base layer suppresses text input', () => {
  const { ctx, input, changes } = makeField();
  ctx.setBaseInputEnabled(false);
  assert.equal(input.handleChar(ctx, 'a'), false);
  assert.deepEqual(changes, []);
});

test('unfocused input ignores characters and deletion', () => {
  installEfx({ keyboard: { isDown: () => true } });
  const { ctx, input, changes } = makeField();
  ctx.focus(null);
  assert.equal(input.handleChar(ctx, 'a'), false);
  input.update(ctx, 0.5);
  assert.deepEqual(changes, []);
});

test('a field renders its placeholder and then its value', () => {
  globalThis.efx.graphics.calls.length = 0;
  const { ctx, input, opts, getValue } = makeField();
  assert.ok(
    globalThis.efx.graphics.calls.some(
      (entry) => entry.op === 'drawText' && entry.args[0] === 'Search...',
    ),
  );
  input.handleChar(ctx, 'x');
  const value = getValue();
  globalThis.efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 5, my: 5, time: 0 }));
  input.draw(ctx, 'search', ui.rect(0, 0, 200, 44), value, opts);
  assert.ok(
    globalThis.efx.graphics.calls.some(
      (entry) => entry.op === 'drawText' && entry.args[0] === 'x',
    ),
  );
});

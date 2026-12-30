// Panel scaffold tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot, fakeFont } = require('./fake-efx.js');

installEfx();
const font = fakeFont();

function characterPanel(overrides = {}) {
  const input = new ui.TextInput();
  const ctx = new ui.Ui();
  const calls = [];
  const cfg = {
    title: 'CHARACTERS',
    meta: '97 of 97 characters',
    titleFont: font,
    metaFont: font,
    search: {
      id: 'char-search',
      value: '',
      placeholder: 'Search characters...',
      font,
      maxLength: 48,
      onChange: () => {},
    },
    chips: {
      items: [
        { key: 'all', label: 'All 97' },
        { key: 'city', label: 'City 37' },
        { key: 'fantasy', label: 'Fantasy 60' },
      ],
      selected: 'all',
      font,
      onChange: () => {},
    },
    action: {
      id: 'random-char',
      label: 'RND',
      font,
      kind: 'ghost',
      onClick: () => calls.push('action'),
    },
    textInput: input,
    ...overrides,
  };
  return { ctx, input, cfg, calls };
}

test('character panel computes the list region after the chips', () => {
  const { ctx, cfg } = characterPanel();
  ctx.beginFrame(snapshot({ mx: 999, my: 999 }));
  const result = ui.drawPanel(ctx, ui.rect(0, 102, 256, 378), cfg);
  assert.equal(result.chipsHeight, 70);
  assert.deepEqual(result.listRect, { x: 0, y: 296, w: 256, h: 184 });
  assert.equal(result.searchFocused, false);
});

test('panel search focuses the field and reports it', () => {
  const { ctx, cfg } = characterPanel();
  ctx.beginFrame(snapshot({ mx: 100, my: 188, pressed: true, down: true }));
  const result = ui.drawPanel(ctx, ui.rect(0, 102, 256, 378), cfg);
  assert.equal(result.searchFocused, true);
  assert.equal(ctx.focusId, 'char-search');
});

test('panel action click and chip selection invoke their callbacks', () => {
  const { ctx, cfg, calls } = characterPanel();
  ctx.beginFrame(snapshot({ mx: 221, my: 127, pressed: true, down: true }));
  ui.drawPanel(ctx, ui.rect(0, 102, 256, 378), cfg);
  assert.deepEqual(calls, ['action']);

  let chip = '';
  const next = characterPanel();
  next.cfg.chips.onChange = (key) => {
    chip = key;
  };
  next.ctx.beginFrame(snapshot({ mx: 47, my: 234, pressed: true, down: true }));
  ui.drawPanel(next.ctx, ui.rect(0, 102, 256, 378), next.cfg);
  assert.equal(chip, 'all');
});

test('panel options row sits between the chips and the list', () => {
  const { ctx, cfg } = characterPanel();
  cfg.options = {
    height: 32,
    gapBefore: 5,
    gapAfter: 7,
    draw: (r) => {
      cfg.optionsRect = r;
    },
  };
  ctx.beginFrame(snapshot({ mx: 999, my: 999 }));
  const result = ui.drawPanel(ctx, ui.rect(0, 102, 256, 378), cfg);
  assert.deepEqual(cfg.optionsRect, {
    x: 10,
    y: 218 + result.chipsHeight + 5,
    w: 236,
    h: 32,
  });
  assert.equal(
    result.listRect.y,
    218 + result.chipsHeight + 5 + 32 + 7,
  );
});

test('panel background and divider are drawn', () => {
  const { ctx, cfg } = characterPanel();
  const efx = installEfx();
  efx.graphics.calls.length = 0;
  ctx.beginFrame(snapshot({ mx: 999, my: 999 }));
  ui.drawPanel(ctx, ui.rect(0, 102, 256, 378), cfg);
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawRect'));
  assert.ok(efx.graphics.calls.some((entry) => entry.op === 'drawPolygon'));
});

// Pointer-captured drag tests.

const test = require('node:test');
const assert = require('node:assert/strict');
const ui = require('../dist/index.js');
const { installEfx, snapshot } = require('./fake-efx.js');

installEfx();
const stage = ui.rect(0, 0, 300, 200);

test('drag starts inside, reports deltas, and ends on release', () => {
  const ctx = new ui.Ui();
  const drag = new ui.Drag();

  ctx.beginFrame(snapshot({ mx: 50, my: 50, pressed: true, down: true }));
  const start = drag.update(ctx, 'orbit', stage, { requireNoHit: true });
  assert.equal(start.active, true);
  assert.equal(start.started, true);
  assert.equal(start.dx, 0);
  assert.equal(ctx.captureId, 'orbit');

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 80, my: 70, down: true }));
  const move = drag.update(ctx, 'orbit', stage, { requireNoHit: true });
  assert.equal(move.active, true);
  assert.equal(move.dx, 30);
  assert.equal(move.dy, 20);

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 80, my: 70, released: true }));
  const end = drag.update(ctx, 'orbit', stage, { requireNoHit: true });
  assert.equal(end.active, false);
  assert.equal(end.ended, true);
  assert.equal(ctx.captureId, null);
});

test('requireNoHit, blockStart, and blocked base input suppress drag start', () => {
  const ctx = new ui.Ui();
  const drag = new ui.Drag();

  ctx.beginFrame(snapshot({ mx: 50, my: 50, pressed: true, down: true }));
  ctx.hitAny = true;
  assert.equal(drag.update(ctx, 'orbit', stage, { requireNoHit: true }).active, false);

  ctx.hitAny = false;
  assert.equal(drag.update(ctx, 'orbit', stage, { blockStart: true }).active, false);

  ctx.endFrame();
  ctx.beginFrame(snapshot({ mx: 50, my: 50, pressed: true, down: true }));
  ctx.setBaseInputEnabled(false);
  assert.equal(drag.update(ctx, 'orbit', stage).active, false);
});

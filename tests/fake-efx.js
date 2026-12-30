// Minimal EFX/test doubles for UI unit tests.

function createGraphics() {
  const calls = [];
  return {
    calls,
    drawRect(x, y, w, h, opts) {
      calls.push({ op: 'drawRect', args: [x, y, w, h, opts] });
    },
    drawPolygon(points, opts) {
      calls.push({ op: 'drawPolygon', args: [points, opts] });
    },
    drawLine(points, opts) {
      calls.push({ op: 'drawLine', args: [points, opts] });
    },
    drawCircle(cx, cy, radius, opts) {
      calls.push({ op: 'drawCircle', args: [cx, cy, radius, opts] });
    },
    drawText(text, font, x, y, opts) {
      calls.push({ op: 'drawText', args: [text, font, x, y, opts] });
      return { width: text.length * 10, height: 20, lines: 1 };
    },
    setClipRect(rect) {
      calls.push({ op: 'setClipRect', args: [rect] });
    },
  };
}

function installEfx(overrides = {}) {
  const graphics = overrides.graphics || createGraphics();
  const efxObject = {
    graphics,
    window: { dpiScale: 1, width: 640, height: 480, ...(overrides.window || {}) },
    mouse: {
      x: 0,
      y: 0,
      wheel: [0, 0],
      isPressed: () => false,
      isReleased: () => false,
      isDown: () => false,
      ...(overrides.mouse || {}),
    },
    keyboard: {
      isDown: () => false,
      ...(overrides.keyboard || {}),
    },
    time: { now: 0, ...(overrides.time || {}) },
  };
  globalThis.efx = efxObject;
  return efxObject;
}

function snapshot(overrides = {}) {
  return {
    mx: 0,
    my: 0,
    pressed: false,
    released: false,
    down: false,
    wheelY: 0,
    time: 0,
    ...overrides,
  };
}

function fakeFont(charWidth = 10) {
  return {
    size: 20,
    lineHeight: 24,
    ascent: 16,
    descent: 4,
    measure(text, opts) {
      const scale = opts && typeof opts.scale === 'number' ? opts.scale : 1;
      return { width: text.length * charWidth * scale, height: 24 * scale, lines: 1 };
    },
    destroy() {},
  };
}

module.exports = {
  createGraphics,
  installEfx,
  snapshot,
  fakeFont,
};

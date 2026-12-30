/* efx-ui v0.1.0 | MIT | generated bundle */
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  C: () => C,
  Drag: () => Drag,
  ScrollView: () => ScrollView,
  ScrollViewFrame: () => ScrollViewFrame,
  Stack: () => Stack,
  TextInput: () => TextInput,
  Ui: () => Ui,
  alignRect: () => alignRect,
  arcPoints: () => arcPoints,
  clamp: () => clamp,
  column: () => column,
  contains: () => contains,
  drawBadge: () => drawBadge,
  drawButton: () => drawButton,
  drawCheckIcon: () => drawCheckIcon,
  drawCheckbox: () => drawCheckbox,
  drawChevron: () => drawChevron,
  drawChips: () => drawChips,
  drawCloseIcon: () => drawCloseIcon,
  drawFrameIcon: () => drawFrameIcon,
  drawHLine: () => drawHLine,
  drawLabel: () => drawLabel,
  drawLoading: () => drawLoading,
  drawModal: () => drawModal,
  drawPanel: () => drawPanel,
  drawPauseIcon: () => drawPauseIcon,
  drawPill: () => drawPill,
  drawPlayIcon: () => drawPlayIcon,
  drawRestartIcon: () => drawRestartIcon,
  drawScrollbar: () => drawScrollbar,
  drawSearchIcon: () => drawSearchIcon,
  drawSpinner: () => drawSpinner,
  drawTabs: () => drawTabs,
  drawText: () => drawText,
  drawToast: () => drawToast,
  drawVLine: () => drawVLine,
  fitTail: () => fitTail,
  fitTailWith: () => fitTailWith,
  fitText: () => fitText,
  fitTextWith: () => fitTextWith,
  formatInt: () => formatInt,
  hexColor: () => hexColor,
  iconButton: () => iconButton,
  inset: () => inset,
  intersect: () => intersect,
  layoutChips: () => layoutChips,
  lineHeightFor: () => lineHeightFor,
  loadFonts: () => loadFonts,
  measureText: () => measureText,
  mix: () => mix,
  paintButton: () => paintButton,
  rect: () => rect,
  roundedRect: () => roundedRect,
  row: () => row,
  slider: () => slider,
  snapshotInput: () => snapshotInput,
  uiTextScaleValue: () => uiTextScaleValue,
  withAlpha: () => withAlpha
});
module.exports = __toCommonJS(index_exports);

// src/rect.ts
function rect(x, y, w, h) {
  return { x, y, w, h };
}
function inset(r, amount) {
  return { x: r.x + amount, y: r.y + amount, w: r.w - amount * 2, h: r.h - amount * 2 };
}
function contains(r, x, y) {
  return x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
}
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function intersect(a, b) {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  const right = Math.min(a.x + a.w, b.x + b.w);
  const bottom = Math.min(a.y + a.h, b.y + b.h);
  return {
    x,
    y,
    w: Math.max(0, right - x),
    h: Math.max(0, bottom - y)
  };
}

// src/layout.ts
var Stack = class {
  constructor(r, axis, opts = {}) {
    this.cursor = 0;
    const pad = opts.pad ?? 0;
    this.x = r.x + pad;
    this.y = r.y + pad;
    this.w = Math.max(0, r.w - pad * 2);
    this.h = Math.max(0, r.h - pad * 2);
    this.axis = axis;
    this.gap = opts.gap ?? 0;
  }
  get remaining() {
    return Math.max(0, (this.axis === "vertical" ? this.h : this.w) - this.cursor);
  }
  take(size) {
    const available = this.axis === "vertical" ? this.h : this.w;
    const used = Math.max(0, Math.min(size, available - this.cursor));
    const r = this.axis === "vertical" ? { x: this.x, y: this.y + this.cursor, w: this.w, h: used } : { x: this.x + this.cursor, y: this.y, w: used, h: this.h };
    this.cursor += used + (used > 0 ? this.gap : 0);
    return r;
  }
  takeRemaining() {
    return this.take(this.remaining);
  }
};
function column(r, opts) {
  return new Stack(r, "vertical", opts);
}
function row(r, opts) {
  return new Stack(r, "horizontal", opts);
}
function alignRect(outer, size, axis, align) {
  if (axis === "vertical") {
    const h = Math.max(0, Math.min(size, outer.h));
    const y = align === "start" ? outer.y : align === "end" ? outer.y + outer.h - h : outer.y + (outer.h - h) / 2;
    return { x: outer.x, y, w: outer.w, h };
  }
  const w = Math.max(0, Math.min(size, outer.w));
  const x = align === "start" ? outer.x : align === "end" ? outer.x + outer.w - w : outer.x + (outer.w - w) / 2;
  return { x, y: outer.y, w, h: outer.h };
}

// src/format.ts
function formatInt(value) {
  const rounded = Math.max(0, Math.round(value));
  const digits = String(rounded);
  let out = "";
  for (let i = 0; i < digits.length; i += 1) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += ",";
    out += digits[i];
  }
  return out;
}

// src/theme.ts
function hexColor(hex, alpha = 1) {
  return [
    (hex >> 16 & 255) / 255,
    (hex >> 8 & 255) / 255,
    (hex & 255) / 255,
    alpha
  ];
}
function withAlpha(color, alpha) {
  return [color[0], color[1], color[2], alpha];
}
function mix(a, b, t) {
  const aa = a.length > 3 ? a[3] : 1;
  const ba = b.length > 3 ? b[3] : 1;
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
    aa + (ba - aa) * t
  ];
}
var C = {
  bg: hexColor(527378),
  bgSoft: hexColor(857117),
  panel: hexColor(988962),
  panel2: hexColor(1186856),
  panelRaised: hexColor(1186856),
  panelDeep: hexColor(659480),
  stage: hexColor(527635),
  stageTop: hexColor(791581),
  line: hexColor(9744073, 0.14),
  lineStrong: hexColor(9744073, 0.28),
  lineFaint: hexColor(9744073, 0.07),
  text: hexColor(15265525),
  muted: hexColor(9412787),
  dim: hexColor(6583946),
  accent: hexColor(5691081),
  accent2: hexColor(8037119),
  amber: hexColor(15841383),
  danger: hexColor(16743302),
  black: hexColor(0),
  white: hexColor(16777215),
  darkInk: hexColor(397334),
  card: hexColor(16777215, 0.024),
  cardHover: hexColor(16777215, 0.055),
  accentWash: hexColor(5691081, 0.14),
  accent2Wash: hexColor(8037119, 0.15),
  amberWash: hexColor(15841383, 0.15),
  dangerWash: hexColor(16743302, 0.14),
  overlay: hexColor(198411, 0.68)
};

// src/input.ts
function snapshotInput() {
  return {
    mx: efx.mouse.x,
    my: efx.mouse.y,
    pressed: efx.mouse.isPressed("left"),
    released: efx.mouse.isReleased("left"),
    down: efx.mouse.isDown("left"),
    wheelY: efx.mouse.wheel[1],
    time: efx.time.now
  };
}

// src/context.ts
var Ui = class {
  constructor() {
    this.mx = 0;
    this.my = 0;
    this.pressed = false;
    this.released = false;
    this.down = false;
    this.wheelY = 0;
    this.time = 0;
    this.focusId = null;
    this.hitAny = false;
    this.enabled = true;
    /** Widget under the pointer this frame, when its ID is supplied. */
    this.hotId = null;
    /** Widget holding the pointer or keyboard activation. */
    this.activeId = null;
    /** Widget receiving drag moves outside its own rectangle. */
    this.captureId = null;
    /** True while a text field owns the keyboard. */
    this.keyboardCaptured = false;
    this.layers = [];
    this.blockingRegions = [];
    this.nextBlockingRegions = [];
    this.clipStack = [];
    this.baseInputEnabled = true;
  }
  beginFrame(snapshot = snapshotInput()) {
    this.mx = snapshot.mx;
    this.my = snapshot.my;
    this.pressed = snapshot.pressed;
    this.released = snapshot.released;
    this.down = snapshot.down;
    this.wheelY = snapshot.wheelY;
    this.time = snapshot.time;
    this.hitAny = false;
    this.hotId = null;
    this.layers.length = 0;
    this.blockingRegions = this.nextBlockingRegions;
    this.nextBlockingRegions = [];
    this.clipStack.length = 0;
    this.baseInputEnabled = true;
    this.keyboardCaptured = this.focusId !== null;
  }
  endFrame() {
    if (this.pressed && !this.hitAny) this.focusId = null;
    if (this.released) {
      this.activeId = null;
      this.captureId = null;
    }
    this.keyboardCaptured = this.focusId !== null;
  }
  hover(r, id) {
    if (!this.inputAllowed() || this.pointerBlocked()) return false;
    const hit = contains(r, this.mx, this.my);
    if (hit && id !== void 0) this.hotId = id;
    return hit;
  }
  /** Register a press on any interactive region. */
  press(r, id) {
    if (!this.inputAllowed() || !this.pressed || this.pointerBlocked()) return false;
    if (!contains(r, this.mx, this.my)) return false;
    this.hitAny = true;
    if (id !== void 0) this.activeId = id;
    return true;
  }
  /** Standard button behavior: true on the press edge inside the rect. */
  button(r, id) {
    if (!this.press(r, id)) return false;
    this.focus(null);
    return true;
  }
  focused(id) {
    return this.focusId === id;
  }
  focus(id) {
    this.focusId = id;
    this.keyboardCaptured = id !== null;
  }
  /**
   * Turn input for the base (non-overlay) UI on or off. Turn it off before
   * drawing lower layers, then open an interactive layer for an overlay.
   */
  setBaseInputEnabled(enabled) {
    this.baseInputEnabled = enabled;
  }
  /**
   * Begin an input layer. A blocking layer registers its region for the next
   * frame, so lower-layer widgets are suppressed once the overlay has drawn
   * once. An interactive layer keeps its own widgets live while base input is
   * disabled.
   */
  beginLayer(id, opts = {}) {
    this.layers.push({
      id,
      blocking: opts.blocking ?? false,
      interactive: opts.interactive ?? false
    });
    if (opts.blocking && opts.blockRect) {
      this.nextBlockingRegions.push({ layerId: id, r: { ...opts.blockRect } });
    }
  }
  endLayer() {
    this.layers.pop();
  }
  /** Intersect a new clip with the current one and apply it to EFX. */
  pushClip(r) {
    this.clipStack.push(r);
    this.applyClip();
  }
  /** Restore the previous clip rectangle. */
  popClip() {
    this.clipStack.pop();
    this.applyClip();
  }
  beginCapture(id) {
    this.captureId = id;
    this.activeId = id;
  }
  endCapture() {
    this.captureId = null;
    this.activeId = null;
  }
  isCaptured(id) {
    return this.captureId === id;
  }
  /** True when the current layer may receive input. */
  get canInteract() {
    return this.inputAllowed();
  }
  /** True when input is currently suppressed for this layer. */
  get inputBlocked() {
    return this.pointerBlocked() || !this.baseInputEnabled && !this.currentLayerInteractive();
  }
  currentLayer() {
    return this.layers.length > 0 ? this.layers[this.layers.length - 1] : null;
  }
  currentLayerId() {
    return this.currentLayer()?.id ?? null;
  }
  currentLayerInteractive() {
    return this.currentLayer()?.interactive ?? false;
  }
  inputAllowed() {
    return this.enabled && (this.baseInputEnabled || this.currentLayerInteractive());
  }
  pointerBlocked() {
    const top = this.currentLayerId();
    for (const region of this.blockingRegions) {
      if (region.layerId !== top && contains(region.r, this.mx, this.my)) return true;
    }
    return false;
  }
  applyClip() {
    let result = null;
    for (const clip of this.clipStack) {
      if (!clip) continue;
      result = result ? intersect(result, clip) : { ...clip };
    }
    efx.graphics.setClipRect(result);
  }
};

// src/text/fit.ts
function fitTextWith(value, maxWidth, measure) {
  if (maxWidth <= 0 || value.length === 0) return "";
  if (measure(value) <= maxWidth) return value;
  let low = 0;
  let high = value.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${value.slice(0, mid).trimEnd()}...`;
    if (measure(candidate) <= maxWidth) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return `${value.slice(0, low).trimEnd()}...`;
}
function fitTailWith(value, maxWidth, measure) {
  if (measure(value) <= maxWidth) return value;
  let start = 0;
  while (start < value.length - 1) {
    const candidate = `...${value.slice(start)}`;
    if (measure(candidate) <= maxWidth) return candidate;
    start += 1;
  }
  return value.slice(-1);
}

// src/text/index.ts
var regularFontData = null;
var boldFontData = null;
var regularFontPath = "";
var semiboldFontPath = "";
var uiDpiScale = 1;
var uiTextScale = 1;
function loadFonts(opts = {}) {
  const regularPath = opts.regular ?? "fonts/ChakraPetch-Regular.ttf";
  const semiboldPath = opts.semibold ?? "fonts/ChakraPetch-SemiBold.ttf";
  if (!regularFontData || regularFontPath !== regularPath) {
    regularFontData = efx.graphics.loadFontData(regularPath);
    regularFontPath = regularPath;
  }
  if (!boldFontData || semiboldFontPath !== semiboldPath) {
    boldFontData = efx.graphics.loadFontData(semiboldPath);
    semiboldFontPath = semiboldPath;
  }
  uiDpiScale = efx.window.dpiScale > 0 ? efx.window.dpiScale : 1;
  uiTextScale = 1 / uiDpiScale;
  const bake = (data, logicalSize) => efx.graphics.createFont(
    data,
    Math.max(1, Math.round(logicalSize * uiDpiScale))
  );
  const regular = bake(regularFontData, 20);
  const bold = bake(boldFontData, 24);
  return {
    tiny: regular,
    small: regular,
    body: regular,
    medium: bold,
    title: bold,
    big: bold
  };
}
function uiTextScaleValue() {
  return uiTextScale;
}
function lineHeightFor(logical) {
  return logical / uiTextScale;
}
function measureText(font, value) {
  return font.measure(value, { scale: uiTextScale });
}
function drawText(value, font, x, y, opts = {}) {
  return efx.graphics.drawText(value, font, x, y, {
    ...opts,
    scale: (opts.scale ?? 1) * uiTextScale
  });
}
var fitCache = /* @__PURE__ */ new Map();
function fitText(value, font, maxWidth) {
  if (maxWidth <= 0 || value.length === 0) return "";
  if (measureText(font, value).width <= maxWidth) return value;
  const key = `${font.size}|${Math.floor(maxWidth)}|${value}`;
  const cached = fitCache.get(key);
  if (cached !== void 0) return cached;
  const result = fitTextWith(
    value,
    maxWidth,
    (candidate) => measureText(font, candidate).width
  );
  if (fitCache.size > 6e3) fitCache.clear();
  fitCache.set(key, result);
  return result;
}
function fitTail(value, font, maxWidth) {
  return fitTailWith(
    value,
    maxWidth,
    (candidate) => measureText(font, candidate).width
  );
}
function drawLabel(value, font, x, y, color, align = "left") {
  return drawText(value, font, x, y, { color, align });
}

// src/draw/shapes.ts
function roundedRect(r, radius, fill, stroke, lineWidth = 1) {
  const rad = Math.max(0, Math.min(radius, r.w / 2, r.h / 2));
  if (rad < 0.5) {
    if (fill) efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: fill });
    if (stroke) efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: stroke, mode: "line", lineWidth });
    return;
  }
  const points = roundedPoints(r, rad, 5);
  if (fill) efx.graphics.drawPolygon(points, { color: fill });
  if (stroke) {
    efx.graphics.drawPolygon(points, {
      color: stroke,
      mode: "line",
      lineWidth,
      join: "bevel"
    });
  }
}
function roundedPoints(r, radius, segments) {
  const points = [];
  const corners = [
    [r.x + r.w - radius, r.y + radius, -Math.PI / 2, 0],
    [r.x + r.w - radius, r.y + r.h - radius, 0, Math.PI / 2],
    [r.x + radius, r.y + r.h - radius, Math.PI / 2, Math.PI],
    [r.x + radius, r.y + radius, Math.PI, Math.PI * 3 / 2]
  ];
  for (const corner of corners) {
    const [cx, cy, start, end] = corner;
    for (let i = 0; i <= segments; i += 1) {
      const angle = start + (end - start) * i / segments;
      points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
    }
  }
  return points;
}
function drawHLine(x, y, w, color) {
  efx.graphics.drawRect(x, y, w, 1, { color });
}
function drawVLine(x, y, h, color) {
  efx.graphics.drawRect(x, y, 1, h, { color });
}
function drawBadge(r, label, font, textColor, fill) {
  roundedRect(r, 4, fill, null);
  drawText(label, font, r.x + r.w / 2, r.y + r.h / 2, {
    color: textColor,
    align: "center",
    valign: "middle"
  });
}
function drawScrollbar(track, scroll, content, viewport) {
  if (content <= viewport + 1 || track.h <= 4) return;
  roundedRect(track, 2, withAlpha(C.white, 0.06), null);
  const ratio = clamp(viewport / content, 0.04, 1);
  const thumbH = Math.max(20, track.h * ratio);
  const maxScroll = Math.max(1, content - viewport);
  const thumbY = track.y + (track.h - thumbH) * clamp(scroll / maxScroll, 0, 1);
  roundedRect(rectAt(track.x, thumbY, track.w, thumbH), 2, withAlpha(C.lineStrong, 0.6), null);
}
function rectAt(x, y, w, h) {
  return { x, y, w, h };
}
function arcPoints(cx, cy, radius, start, end, segments) {
  const points = [];
  for (let i = 0; i <= segments; i += 1) {
    const angle = start + (end - start) * i / segments;
    points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
  }
  return points;
}
function drawSpinner(cx, cy, radius, phase, color) {
  const start = phase % (Math.PI * 2);
  efx.graphics.drawLine(arcPoints(cx, cy, radius, start, start + Math.PI * 1.45, 18), {
    color,
    lineWidth: 2,
    cap: "square"
  });
}

// src/draw/icons.ts
function drawPlayIcon(r, color) {
  efx.graphics.drawPolygon(
    [
      [r.x + r.w * 0.34, r.y + r.h * 0.24],
      [r.x + r.w * 0.34, r.y + r.h * 0.76],
      [r.x + r.w * 0.76, r.y + r.h * 0.5]
    ],
    { color }
  );
}
function drawPauseIcon(r, color) {
  const barW = Math.max(2, r.w * 0.16);
  efx.graphics.drawRect(r.x + r.w * 0.32 - barW / 2, r.y + r.h * 0.26, barW, r.h * 0.48, { color });
  efx.graphics.drawRect(r.x + r.w * 0.68 - barW / 2, r.y + r.h * 0.26, barW, r.h * 0.48, { color });
}
function drawChevron(r, direction, color) {
  const x1 = r.x + r.w * (direction < 0 ? 0.62 : 0.38);
  const x2 = r.x + r.w * (direction < 0 ? 0.38 : 0.62);
  efx.graphics.drawLine(
    [
      [x1, r.y + r.h * 0.3],
      [x2, r.y + r.h * 0.5],
      [x1, r.y + r.h * 0.7]
    ],
    { color, lineWidth: 1.8, cap: "square" }
  );
}
function drawRestartIcon(r, color) {
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const radius = Math.min(r.w, r.h) * 0.27;
  efx.graphics.drawLine(arcPoints(cx, cy, radius, -0.35, Math.PI * 1.55, 15), {
    color,
    lineWidth: 1.6
  });
  efx.graphics.drawPolygon(
    [
      [cx + radius - 1, cy - radius - 3],
      [cx + radius + 5, cy - radius + 1],
      [cx + radius - 1, cy - radius + 5]
    ],
    { color }
  );
}
function drawFrameIcon(r, color) {
  const x0 = r.x + r.w * 0.28;
  const x1 = r.x + r.w * 0.72;
  const y0 = r.y + r.h * 0.28;
  const y1 = r.y + r.h * 0.72;
  const arm = 3;
  efx.graphics.drawLine([[x0, y0 + arm], [x0, y0], [x0 + arm, y0]], { color, lineWidth: 1.4 });
  efx.graphics.drawLine([[x1 - arm, y0], [x1, y0], [x1, y0 + arm]], { color, lineWidth: 1.4 });
  efx.graphics.drawLine([[x0, y1 - arm], [x0, y1], [x0 + arm, y1]], { color, lineWidth: 1.4 });
  efx.graphics.drawLine([[x1 - arm, y1], [x1, y1], [x1, y1 - arm]], { color, lineWidth: 1.4 });
}
function drawSearchIcon(cx, cy, radius, color) {
  efx.graphics.drawCircle(cx, cy, radius, { color, mode: "line", lineWidth: 1.3, segments: 16 });
  efx.graphics.drawLine(
    [
      [cx + radius * 0.7, cy + radius * 0.7],
      [cx + radius * 1.6, cy + radius * 1.6]
    ],
    { color, lineWidth: 1.3, cap: "square" }
  );
}
function drawCheckIcon(r, color) {
  efx.graphics.drawLine(
    [
      [r.x + r.w * 0.2, r.y + r.h * 0.52],
      [r.x + r.w * 0.43, r.y + r.h * 0.75],
      [r.x + r.w * 0.82, r.y + r.h * 0.25]
    ],
    { color, lineWidth: 1.8, cap: "square" }
  );
}
function drawCloseIcon(r, color) {
  efx.graphics.drawLine(
    [
      [r.x + r.w * 0.3, r.y + r.h * 0.3],
      [r.x + r.w * 0.7, r.y + r.h * 0.7]
    ],
    { color, lineWidth: 1.6 }
  );
  efx.graphics.drawLine(
    [
      [r.x + r.w * 0.7, r.y + r.h * 0.3],
      [r.x + r.w * 0.3, r.y + r.h * 0.7]
    ],
    { color, lineWidth: 1.6 }
  );
}

// src/widgets/button.ts
function paintButton(r, label, font, style, hover, pressed, selected = false) {
  const fill = selected ? style.selectedFill ?? style.hoverFill ?? style.fill ?? C.panel2 : pressed ? style.pressFill ?? style.hoverFill ?? style.fill ?? C.panel2 : hover ? style.hoverFill ?? style.fill ?? C.panel2 : style.fill ?? C.panel2;
  const stroke = selected ? style.selectedStroke ?? style.hoverStroke ?? style.stroke ?? C.line : hover ? style.hoverStroke ?? style.stroke ?? C.line : style.stroke ?? C.line;
  roundedRect(r, style.radius ?? 8, fill, stroke, 1);
  if (label !== null) {
    const padding = style.padding ?? 8;
    const align = style.align ?? "center";
    const textColor = selected ? style.selectedText ?? C.darkInk : style.text ?? C.text;
    const x = align === "left" ? r.x + padding : align === "right" ? r.x + r.w - padding : r.x + r.w / 2;
    const fitted = fitText(label, font, Math.max(4, r.w - padding * 2));
    drawText(fitted, font, x, r.y + r.h / 2, {
      color: textColor,
      align,
      valign: "middle"
    });
  }
}
function drawButton(ui, id, r, label, opts) {
  const hover = ui.hover(r, id);
  const pressed = hover && ui.down;
  const kind = opts.kind ?? "default";
  const style = kind === "primary" ? {
    fill: withAlpha(C.accent, 0.12),
    hoverFill: withAlpha(C.accent, 0.2),
    stroke: withAlpha(C.accent, 0.38),
    hoverStroke: C.accent,
    text: C.accent,
    radius: opts.radius ?? 8,
    padding: opts.padding ?? 8
  } : kind === "info" ? {
    fill: C.card,
    hoverFill: C.accent2Wash,
    stroke: C.line,
    hoverStroke: withAlpha(C.accent2, 0.45),
    text: C.accent2,
    radius: opts.radius ?? 8,
    padding: opts.padding ?? 8
  } : kind === "ghost" ? {
    fill: C.panelDeep,
    hoverFill: C.cardHover,
    stroke: C.line,
    hoverStroke: C.lineStrong,
    text: C.muted,
    radius: opts.radius ?? 7,
    padding: opts.padding ?? 8
  } : {
    fill: C.card,
    hoverFill: C.cardHover,
    stroke: C.line,
    hoverStroke: C.lineStrong,
    text: C.text,
    radius: opts.radius ?? 8,
    padding: opts.padding ?? 8
  };
  paintButton(r, label, opts.font, style, hover, pressed);
  return ui.button(r, id);
}

// src/widgets/checkbox.ts
function drawCheckbox(ui, id, r, checked, label, font) {
  const hover = ui.hover(r, id);
  const box = 16;
  const by = r.y + (r.h - box) / 2;
  roundedRect(
    rect(r.x, by, box, box),
    3,
    checked ? C.accent : withAlpha(C.black, 0.6),
    checked ? C.accent : hover ? C.lineStrong : C.line,
    1
  );
  if (checked) drawCheckIcon(rect(r.x + 1, by + 1, box - 2, box - 2), C.darkInk);
  drawText(
    fitText(label, font, Math.max(4, r.w - box - 6)),
    font,
    r.x + box + 6,
    r.y + r.h / 2,
    { color: hover ? C.text : checked ? C.text : C.muted, valign: "middle" }
  );
  return ui.button(r, id);
}

// src/widgets/text-field.ts
var TextInput = class {
  constructor() {
    this.fields = /* @__PURE__ */ new Map();
    this.deleteHeld = false;
    this.deleteHoldTime = 0;
    this.deleteRepeatTime = 0;
  }
  /**
   * Draw and hit-test a field. Returns true when the field was just focused
   * by a press, so the app can reset its scroll position.
   */
  draw(ui, id, r, value, opts) {
    const focused = ui.focused(id);
    const hover = ui.hover(r, id);
    const stroke = focused ? withAlpha(C.accent, 0.55) : hover ? C.lineStrong : C.line;
    roundedRect(r, 9, C.panelDeep, stroke, 1);
    if (focused) {
      efx.graphics.drawRect(r.x, r.y - 1, r.w, 1, {
        color: withAlpha(C.accent, 0.25)
      });
    }
    drawSearchIcon(r.x + 15, r.y + r.h / 2, 5, focused ? C.accent : C.dim);
    const textX = r.x + 28;
    const maxW = r.w - 38;
    const shown = value.length === 0 ? "" : focused ? fitTail(value, opts.font, maxW) : fitText(value, opts.font, maxW);
    if (shown.length > 0) {
      drawText(shown, opts.font, textX, r.y + r.h / 2, {
        color: C.text,
        valign: "middle"
      });
    } else {
      drawText(fitText(opts.placeholder, opts.font, maxW), opts.font, textX, r.y + r.h / 2, {
        color: C.dim,
        valign: "middle"
      });
    }
    if (focused && Math.floor(ui.time * 2) % 2 === 0) {
      const caretX = textX + (shown.length > 0 ? measureText(opts.font, shown).width : 0) + 1;
      if (caretX < r.x + r.w - 6) {
        efx.graphics.drawRect(caretX, r.y + 8, 1, r.h - 16, { color: C.accent });
      }
    }
    let state = this.fields.get(id);
    if (!state) {
      state = { value, cursor: value.length, opts };
      this.fields.set(id, state);
    }
    state.value = value;
    state.opts = opts;
    state.cursor = clamp(state.cursor, 0, value.length);
    if (ui.press(r, id)) {
      ui.focus(id);
      state.cursor = value.length;
      this.resetDelete();
      return true;
    }
    return false;
  }
  /** Route a decoded character event to the focused field. */
  handleChar(ui, char) {
    if (!ui.canInteract || !ui.focusId) return false;
    if (!char || char === "\n" || char === "\r" || char === "	") return false;
    const state = this.fields.get(ui.focusId);
    if (!state) return false;
    const max = state.opts.maxLength ?? 48;
    if (state.value.length >= max) return false;
    const cursor = clamp(state.cursor, 0, state.value.length);
    const next = `${state.value.slice(0, cursor)}${char}${state.value.slice(cursor)}`;
    state.value = next;
    state.cursor = cursor + char.length;
    state.opts.onChange?.(next);
    return true;
  }
  /**
   * Poll the delete keys for hold-to-repeat. macOS reports the main Delete key
   * as either backspace or delete depending on the keyboard.
   */
  update(ui, dt) {
    if (!ui.canInteract || !ui.focusId) {
      this.resetDelete();
      return;
    }
    const state = this.fields.get(ui.focusId);
    if (!state) {
      this.resetDelete();
      return;
    }
    const held = efx.keyboard.isDown("backspace") || efx.keyboard.isDown("delete");
    if (!held) {
      this.resetDelete();
      return;
    }
    if (!this.deleteHeld) {
      this.deleteHeld = true;
      this.deleteHoldTime = 0;
      this.deleteRepeatTime = 0;
      this.deleteAtCursor(state);
      return;
    }
    this.deleteHoldTime += dt;
    if (this.deleteHoldTime < 0.35) return;
    this.deleteRepeatTime += dt;
    while (this.deleteRepeatTime >= 0.045) {
      this.deleteRepeatTime -= 0.045;
      this.deleteAtCursor(state);
    }
  }
  /** Drop transient deletion state without clearing the value. */
  blur() {
    this.resetDelete();
  }
  deleteAtCursor(state) {
    if (state.cursor <= 0 || state.value.length === 0) return;
    const cursor = clamp(state.cursor, 1, state.value.length);
    const next = `${state.value.slice(0, cursor - 1)}${state.value.slice(cursor)}`;
    state.value = next;
    state.cursor = cursor - 1;
    state.opts.onChange?.(next);
  }
  resetDelete() {
    this.deleteHeld = false;
    this.deleteHoldTime = 0;
    this.deleteRepeatTime = 0;
  }
};

// src/widgets/scroll.ts
var ScrollViewFrame = class {
  constructor(ui, id, rect2, offset, contentHeight) {
    this.ui = ui;
    this.id = id;
    this.rect = rect2;
    this.offset = offset;
    this.contentHeight = contentHeight;
  }
  get maxScroll() {
    return Math.max(0, this.contentHeight - this.rect.h);
  }
  /** Clip-aware hover: the pointer must be inside the viewport. */
  hover(r) {
    return contains(this.rect, this.ui.mx, this.ui.my) && this.ui.hover(r);
  }
  /** Clip-aware press handling for rows and cards. */
  button(r, id) {
    return contains(this.rect, this.ui.mx, this.ui.my) && this.ui.button(r, id);
  }
  /** Fixed-height virtualization range, with one row of overscan per side. */
  visibleRange(itemHeight, count) {
    if (itemHeight <= 0 || count <= 0) return { start: 0, end: 0 };
    const start = Math.max(0, Math.floor(this.offset / itemHeight) - 1);
    const end = Math.min(count, Math.ceil((this.offset + this.rect.h) / itemHeight) + 1);
    return { start, end };
  }
  rowTop(index, itemHeight) {
    return this.rect.y + index * itemHeight - this.offset;
  }
  /** Restore the previous clip and draw the scrollbar. */
  end() {
    this.ui.popClip();
    drawScrollbar(
      rect(this.rect.x + this.rect.w - 7, this.rect.y + 4, 4, this.rect.h - 8),
      this.offset,
      this.contentHeight,
      this.rect.h
    );
  }
};
var ScrollView = class {
  constructor() {
    this.offsets = /* @__PURE__ */ new Map();
  }
  begin(ui, id, r, opts) {
    const max = Math.max(0, opts.contentHeight - r.h);
    let offset = clamp(this.offsets.get(id) ?? 0, 0, max);
    if (ui.canInteract && ui.wheelY !== 0 && contains(r, ui.mx, ui.my) && max > 0) {
      offset = clamp(offset - ui.wheelY * (opts.wheelStep ?? 52), 0, max);
      ui.wheelY = 0;
    }
    this.offsets.set(id, offset);
    ui.pushClip(r);
    return new ScrollViewFrame(ui, id, r, offset, opts.contentHeight);
  }
  reset(id) {
    this.offsets.set(id, 0);
  }
  scrollTo(id, offset) {
    this.offsets.set(id, Math.max(0, offset));
  }
  resetAll() {
    this.offsets.clear();
  }
};

// src/widgets/chips.ts
function layoutChips(items, x, y, maxW, font) {
  const gap = 6;
  const h = 32;
  let cx = x;
  let cy = y;
  const laidOut = [];
  for (const item of items) {
    const width = Math.ceil(measureText(font, item.label).width) + 14;
    if (cx > x && cx + width > x + maxW) {
      cx = x;
      cy += h + gap;
    }
    laidOut.push({ ...item, r: rect(cx, cy, width, h) });
    cx += width + gap;
  }
  return { items: laidOut, height: cy - y + h };
}
function drawChips(ui, chips, selectedKey, font, onSelect) {
  let chosen = null;
  for (const chip of chips) {
    const selected = chip.key === selectedKey;
    const hover = ui.hover(chip.r);
    paintButton(
      chip.r,
      chip.label,
      font,
      {
        fill: C.card,
        hoverFill: C.cardHover,
        selectedFill: C.accent,
        stroke: C.line,
        hoverStroke: C.lineStrong,
        selectedStroke: C.accent,
        text: C.muted,
        selectedText: C.darkInk,
        radius: 11,
        padding: 6
      },
      hover,
      false,
      selected
    );
    if (ui.button(chip.r, `chip-${chip.key}`)) {
      chosen = chip.key;
      onSelect?.(chip.key);
    }
  }
  return chosen;
}

// src/widgets/tabs.ts
function drawTabs(ui, r, items, selectedId, font, onSelect) {
  efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: C.panel2 });
  drawHLine(r.x, r.y + r.h - 1, r.w, C.line);
  const width = items.length > 0 ? r.w / items.length : r.w;
  let current = selectedId;
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const tr = rect(r.x + i * width, r.y, width, r.h);
    const hover = ui.hover(tr);
    paintButton(
      tr,
      item.label,
      font,
      {
        fill: current === item.id ? C.accentWash : C.panel2,
        hoverFill: C.cardHover,
        selectedFill: C.accentWash,
        selectedStroke: C.accent,
        stroke: C.panel2,
        text: C.muted,
        selectedText: C.accent,
        radius: 2,
        padding: 6
      },
      hover,
      false,
      current === item.id
    );
    if (ui.button(tr, `tab-${item.id}`) && current !== item.id) {
      current = item.id;
      onSelect?.(item.id);
    }
    if (current === item.id) drawHLine(tr.x + 7, r.y + r.h - 2, tr.w - 14, C.accent);
  }
  return current;
}

// src/widgets/pill.ts
function drawPill(r, label, font, opts = {}) {
  const padding = opts.padding ?? 9;
  roundedRect(r, opts.radius ?? 13, opts.fill ?? C.card, opts.stroke ?? C.line, 1);
  drawText(
    fitText(label, font, Math.max(0, r.w - padding * 2)),
    font,
    r.x + padding,
    r.y + (opts.textOffsetY ?? 3),
    { color: opts.textColor ?? C.muted }
  );
}

// src/widgets/panel.ts
function drawPanel(ui, panel, cfg) {
  efx.graphics.drawRect(panel.x, panel.y, panel.w, panel.h, { color: C.panel });
  drawVLine(panel.x + panel.w - 1, panel.y, panel.h, C.line);
  const pad = cfg.pad ?? 10;
  const titleY = panel.y + 10;
  const chipsTop = panel.y + 116;
  const chips = layoutChips(
    cfg.chips.items,
    panel.x + pad,
    chipsTop,
    panel.w - pad * 2,
    cfg.chips.font
  );
  drawText(cfg.title, cfg.titleFont, panel.x + pad, titleY, { color: C.text });
  drawText(
    fitText(cfg.meta, cfg.metaFont, Math.max(0, panel.w - pad * 2 - (cfg.action ? 60 : 0))),
    cfg.metaFont,
    panel.x + pad,
    titleY + 27,
    { color: C.muted }
  );
  if (cfg.action) {
    const actionW = cfg.action.width ?? 50;
    const actionH = cfg.action.height ?? 30;
    const actionRect = rect(panel.x + panel.w - pad - actionW, titleY, actionW, actionH);
    const clicked = drawButton(ui, cfg.action.id, actionRect, cfg.action.label, {
      kind: cfg.action.kind ?? "ghost",
      font: cfg.action.font,
      radius: cfg.action.radius ?? 6,
      padding: cfg.action.padding ?? 2
    });
    if (clicked) cfg.action.onClick();
  }
  const searchRect = rect(panel.x + pad, panel.y + 64, panel.w - pad * 2, 44);
  const searchFocused = cfg.textInput.draw(ui, cfg.search.id, searchRect, cfg.search.value, {
    placeholder: cfg.search.placeholder,
    font: cfg.search.font,
    maxLength: cfg.search.maxLength,
    onChange: cfg.search.onChange
  });
  drawChips(ui, chips.items, cfg.chips.selected, cfg.chips.font, cfg.chips.onChange);
  let listTop;
  if (cfg.options) {
    const optionsY = chipsTop + chips.height + (cfg.options.gapBefore ?? 0);
    cfg.options.draw(rect(panel.x + pad, optionsY, panel.w - pad * 2, cfg.options.height));
    listTop = optionsY + cfg.options.height + (cfg.options.gapAfter ?? 7);
  } else {
    listTop = chipsTop + chips.height + 8;
  }
  return {
    listRect: rect(
      panel.x,
      listTop,
      panel.w,
      Math.max(0, panel.y + panel.h - listTop)
    ),
    searchFocused,
    chipsHeight: chips.height
  };
}

// src/widgets/slider.ts
function slider(ui, id, track, value, opts = {}) {
  const current = clamp(value, 0, 1);
  const trackColor = opts.trackColor ?? withAlpha(C.white, 0.08);
  const fillColor = opts.fillColor ?? C.accent;
  const knobColor = opts.knobColor ?? C.accent;
  const knobRadius = opts.knobRadius ?? 5;
  roundedRect(track, 2, trackColor, null);
  if (current > 0) {
    roundedRect(rect(track.x, track.y, track.w * current, track.h), 2, fillColor, null);
  }
  efx.graphics.drawCircle(
    track.x + track.w * current,
    track.y + track.h / 2,
    knobRadius,
    { color: knobColor, segments: 20 }
  );
  const padding = opts.hitPadding ?? 8;
  const hit = rect(track.x, track.y - padding, track.w, track.h + padding * 2);
  const valueFromX = (mx) => clamp((mx - track.x) / Math.max(1, track.w), 0, 1);
  let next = current;
  let changed = false;
  let dragging = false;
  if (!opts.disabled && ui.canInteract) {
    if (ui.press(hit, id)) {
      ui.beginCapture(id);
      next = valueFromX(ui.mx);
      changed = next !== current;
      dragging = true;
    } else if (ui.isCaptured(id)) {
      if (ui.down) {
        next = valueFromX(ui.mx);
        changed = next !== current;
        dragging = true;
      } else {
        ui.endCapture();
      }
    }
  }
  return { value: next, changed, dragging };
}

// src/widgets/icon-button.ts
function iconButton(ui, id, r, opts) {
  const hover = !opts.disabled && ui.hover(r, id);
  const pressed = hover && ui.down;
  paintButton(r, null, opts.font, opts.style, hover, pressed);
  const clicked = !opts.disabled && ui.button(r, id);
  if (clicked) opts.onClick?.();
  const color = hover ? opts.hoverColor ?? opts.color ?? C.text : opts.color ?? C.text;
  opts.draw(r, color);
  return clicked;
}

// src/widgets/drag.ts
var Drag = class {
  constructor() {
    this.active = false;
    this.lastX = 0;
    this.lastY = 0;
  }
  update(ui, id, r, opts = {}) {
    let started = false;
    let ended = false;
    let dx = 0;
    let dy = 0;
    if (this.active && !ui.canInteract) {
      this.active = false;
      ended = true;
      ui.endCapture();
    }
    if (!this.active) {
      const canStart = !opts.disabled && !opts.blockStart && ui.canInteract && ui.pressed && contains(r, ui.mx, ui.my) && (!opts.requireNoHit || !ui.hitAny);
      if (canStart) {
        this.active = true;
        started = true;
        this.lastX = ui.mx;
        this.lastY = ui.my;
        ui.beginCapture(id);
      }
    }
    if (this.active) {
      if (ui.down) {
        dx = ui.mx - this.lastX;
        dy = ui.my - this.lastY;
        this.lastX = ui.mx;
        this.lastY = ui.my;
      } else {
        this.active = false;
        ended = true;
        ui.endCapture();
      }
    }
    return { active: this.active, started, ended, dx, dy, x: ui.mx, y: ui.my };
  }
};

// src/widgets/modal.ts
function drawModal(ui, screen, cfg) {
  efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, { color: C.overlay });
  const cardW = Math.min(cfg.width ?? 620, screen.w - 32);
  const cardH = Math.min(cfg.height ?? 460, screen.h - 32);
  const card = rect(
    screen.x + (screen.w - cardW) / 2,
    screen.y + (screen.h - cardH) / 2,
    cardW,
    cardH
  );
  roundedRect(card, 14, C.panel, C.lineStrong, 1);
  if (ui.pressed && !ui.hitAny && !contains(card, ui.mx, ui.my)) {
    return true;
  }
  const pad = cfg.pad ?? 22;
  drawText(cfg.title, cfg.titleFont, card.x + pad, card.y + 18, { color: C.text });
  const closeRect = rect(card.x + card.w - pad - 26, card.y + 16, 26, 26);
  const closeClicked = iconButton(ui, `${cfg.id}-close`, closeRect, {
    font: cfg.closeFont,
    style: {
      fill: C.card,
      hoverFill: C.dangerWash,
      stroke: C.line,
      hoverStroke: C.danger,
      radius: 7
    },
    draw: drawCloseIcon,
    color: C.muted,
    hoverColor: C.danger
  });
  cfg.body(card);
  return closeClicked;
}

// src/widgets/loading.ts
function drawLoading(screen, cfg) {
  efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, {
    color: withAlpha(C.black, 0.55)
  });
  const cardW = Math.min(320, Math.max(0, screen.w - 24));
  const cardH = 100;
  const card = rect(
    screen.x + (screen.w - cardW) / 2,
    screen.y + (screen.h - cardH) / 2,
    cardW,
    cardH
  );
  roundedRect(card, 12, C.panel, C.lineStrong, 1);
  drawSpinner(card.x + 30, card.y + cardH / 2 - 4, 11, cfg.time * 5, C.accent);
  drawText(
    fitText(cfg.title, cfg.titleFont, Math.max(0, card.w - 70)),
    cfg.titleFont,
    card.x + 56,
    card.y + 14,
    { color: C.text }
  );
  drawText(
    fitText(cfg.detail, cfg.detailFont, Math.max(0, card.w - 70)),
    cfg.detailFont,
    card.x + 56,
    card.y + 44,
    { color: C.muted }
  );
  const bar = rect(card.x + 56, card.y + 72, card.w - 70, 4);
  roundedRect(bar, 2, withAlpha(C.white, 0.08), null);
  roundedRect(rect(bar.x, bar.y, bar.w * 0.4, bar.h), 2, withAlpha(C.accent, 0.7), null);
}

// src/widgets/toast.ts
function drawToast(cfg) {
  if (!cfg.message || cfg.now > cfg.until) return false;
  const maxW = Math.min(560, cfg.screenWidth - 32);
  const text = fitText(cfg.message, cfg.font, maxW - 24);
  const width = Math.min(maxW, measureText(cfg.font, text).width + 24);
  const r = rect(
    cfg.screenWidth / 2 - width / 2,
    cfg.top + 12,
    width,
    34
  );
  roundedRect(
    r,
    8,
    withAlpha(C.panelRaised, 0.98),
    cfg.error ? withAlpha(C.danger, 0.5) : C.lineStrong,
    1
  );
  drawText(text, cfg.font, r.x + r.w / 2, r.y + r.h / 2, {
    color: cfg.error ? C.danger : C.text,
    align: "center",
    valign: "middle"
  });
  return true;
}

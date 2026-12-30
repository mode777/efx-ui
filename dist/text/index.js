"use strict";
/**
 * Text services: DPI-aware font baking, measurement, drawing, and fitting.
 *
 * Layout coordinates stay in logical pixels. Glyph atlases are baked at the
 * display's device-pixel density and text is drawn at 1/dpiScale, so retina
 * surfaces get crisp glyphs without changing layout.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fitTextWith = exports.fitTailWith = void 0;
exports.loadFonts = loadFonts;
exports.uiTextScaleValue = uiTextScaleValue;
exports.lineHeightFor = lineHeightFor;
exports.measureText = measureText;
exports.drawText = drawText;
exports.fitText = fitText;
exports.fitTail = fitTail;
exports.drawLabel = drawLabel;
const fit_1 = require("./fit");
// Keep the parsed FontData alive for the lifetime of the process. The baked
// atlases are created later (after the first 3D upload; see App.render).
let regularFontData = null;
let boldFontData = null;
let regularFontPath = '';
let semiboldFontPath = '';
let uiDpiScale = 1;
let uiTextScale = 1;
/**
 * Bake glyph atlases at device-pixel density and draw at 1/dpi scale. The
 * frame stays in logical pixels (so layout is unchanged), but on a retina
 * surface every glyph is sampled at its native atlas resolution instead of
 * being upscaled.
 */
function loadFonts(opts = {}) {
    const regularPath = opts.regular ?? 'fonts/ChakraPetch-Regular.ttf';
    const semiboldPath = opts.semibold ?? 'fonts/ChakraPetch-SemiBold.ttf';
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
    const bake = (data, logicalSize) => efx.graphics.createFont(data, Math.max(1, Math.round(logicalSize * uiDpiScale)));
    const regular = bake(regularFontData, 20);
    const bold = bake(boldFontData, 24);
    return {
        tiny: regular,
        small: regular,
        body: regular,
        medium: bold,
        title: bold,
        big: bold,
    };
}
function uiTextScaleValue() {
    return uiTextScale;
}
/** Convert a logical line-height into the pre-scale value EFX expects. */
function lineHeightFor(logical) {
    return logical / uiTextScale;
}
function measureText(font, value) {
    return font.measure(value, { scale: uiTextScale });
}
function drawText(value, font, x, y, opts = {}) {
    return efx.graphics.drawText(value, font, x, y, {
        ...opts,
        scale: (opts.scale ?? 1) * uiTextScale,
    });
}
const fitCache = new Map();
/** Truncate text to fit a width, appending `...` when necessary. */
function fitText(value, font, maxWidth) {
    if (maxWidth <= 0 || value.length === 0)
        return '';
    if (measureText(font, value).width <= maxWidth)
        return value;
    const key = `${font.size}|${Math.floor(maxWidth)}|${value}`;
    const cached = fitCache.get(key);
    if (cached !== undefined)
        return cached;
    const result = (0, fit_1.fitTextWith)(value, maxWidth, (candidate) => measureText(font, candidate).width);
    if (fitCache.size > 6000)
        fitCache.clear();
    fitCache.set(key, result);
    return result;
}
/** Keep the tail of a string visible (used by focused search fields). */
function fitTail(value, font, maxWidth) {
    return (0, fit_1.fitTailWith)(value, maxWidth, (candidate) => measureText(font, candidate).width);
}
function drawLabel(value, font, x, y, color, align = 'left') {
    return drawText(value, font, x, y, { color, align });
}
var fit_2 = require("./fit");
Object.defineProperty(exports, "fitTailWith", { enumerable: true, get: function () { return fit_2.fitTailWith; } });
Object.defineProperty(exports, "fitTextWith", { enumerable: true, get: function () { return fit_2.fitTextWith; } });

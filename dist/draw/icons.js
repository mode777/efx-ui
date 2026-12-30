"use strict";
/** Small icon glyphs drawn with EFX primitives. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawPlayIcon = drawPlayIcon;
exports.drawPauseIcon = drawPauseIcon;
exports.drawChevron = drawChevron;
exports.drawRestartIcon = drawRestartIcon;
exports.drawFrameIcon = drawFrameIcon;
exports.drawSearchIcon = drawSearchIcon;
exports.drawCheckIcon = drawCheckIcon;
exports.drawCloseIcon = drawCloseIcon;
const shapes_1 = require("./shapes");
function drawPlayIcon(r, color) {
    efx.graphics.drawPolygon([
        [r.x + r.w * 0.34, r.y + r.h * 0.24],
        [r.x + r.w * 0.34, r.y + r.h * 0.76],
        [r.x + r.w * 0.76, r.y + r.h * 0.5],
    ], { color });
}
function drawPauseIcon(r, color) {
    const barW = Math.max(2, r.w * 0.16);
    efx.graphics.drawRect(r.x + r.w * 0.32 - barW / 2, r.y + r.h * 0.26, barW, r.h * 0.48, { color });
    efx.graphics.drawRect(r.x + r.w * 0.68 - barW / 2, r.y + r.h * 0.26, barW, r.h * 0.48, { color });
}
function drawChevron(r, direction, color) {
    const x1 = r.x + r.w * (direction < 0 ? 0.62 : 0.38);
    const x2 = r.x + r.w * (direction < 0 ? 0.38 : 0.62);
    efx.graphics.drawLine([
        [x1, r.y + r.h * 0.3],
        [x2, r.y + r.h * 0.5],
        [x1, r.y + r.h * 0.7],
    ], { color, lineWidth: 1.8, cap: 'square' });
}
function drawRestartIcon(r, color) {
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const radius = Math.min(r.w, r.h) * 0.27;
    efx.graphics.drawLine((0, shapes_1.arcPoints)(cx, cy, radius, -0.35, Math.PI * 1.55, 15), {
        color,
        lineWidth: 1.6,
    });
    efx.graphics.drawPolygon([
        [cx + radius - 1, cy - radius - 3],
        [cx + radius + 5, cy - radius + 1],
        [cx + radius - 1, cy - radius + 5],
    ], { color });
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
    efx.graphics.drawCircle(cx, cy, radius, { color, mode: 'line', lineWidth: 1.3, segments: 16 });
    efx.graphics.drawLine([
        [cx + radius * 0.7, cy + radius * 0.7],
        [cx + radius * 1.6, cy + radius * 1.6],
    ], { color, lineWidth: 1.3, cap: 'square' });
}
function drawCheckIcon(r, color) {
    efx.graphics.drawLine([
        [r.x + r.w * 0.2, r.y + r.h * 0.52],
        [r.x + r.w * 0.43, r.y + r.h * 0.75],
        [r.x + r.w * 0.82, r.y + r.h * 0.25],
    ], { color, lineWidth: 1.8, cap: 'square' });
}
function drawCloseIcon(r, color) {
    efx.graphics.drawLine([
        [r.x + r.w * 0.3, r.y + r.h * 0.3],
        [r.x + r.w * 0.7, r.y + r.h * 0.7],
    ], { color, lineWidth: 1.6 });
    efx.graphics.drawLine([
        [r.x + r.w * 0.7, r.y + r.h * 0.3],
        [r.x + r.w * 0.3, r.y + r.h * 0.7],
    ], { color, lineWidth: 1.6 });
}

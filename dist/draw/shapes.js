"use strict";
/** Primitive shape and decoration painters for the UI kit. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.roundedRect = roundedRect;
exports.drawHLine = drawHLine;
exports.drawVLine = drawVLine;
exports.drawBadge = drawBadge;
exports.drawScrollbar = drawScrollbar;
exports.arcPoints = arcPoints;
exports.drawSpinner = drawSpinner;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
/** Draw a rounded rectangle via a polygon, since EFX has no rounded-rect verb. */
function roundedRect(r, radius, fill, stroke, lineWidth = 1) {
    const rad = Math.max(0, Math.min(radius, r.w / 2, r.h / 2));
    if (rad < 0.5) {
        if (fill)
            efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: fill });
        if (stroke)
            efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: stroke, mode: 'line', lineWidth });
        return;
    }
    const points = roundedPoints(r, rad, 5);
    if (fill)
        efx.graphics.drawPolygon(points, { color: fill });
    if (stroke) {
        efx.graphics.drawPolygon(points, {
            color: stroke,
            mode: 'line',
            lineWidth,
            join: 'bevel',
        });
    }
}
function roundedPoints(r, radius, segments) {
    const points = [];
    const corners = [
        [r.x + r.w - radius, r.y + radius, -Math.PI / 2, 0],
        [r.x + r.w - radius, r.y + r.h - radius, 0, Math.PI / 2],
        [r.x + radius, r.y + r.h - radius, Math.PI / 2, Math.PI],
        [r.x + radius, r.y + radius, Math.PI, (Math.PI * 3) / 2],
    ];
    for (const corner of corners) {
        const [cx, cy, start, end] = corner;
        for (let i = 0; i <= segments; i += 1) {
            const angle = start + ((end - start) * i) / segments;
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
    (0, index_1.drawText)(label, font, r.x + r.w / 2, r.y + r.h / 2, {
        color: textColor,
        align: 'center',
        valign: 'middle',
    });
}
function drawScrollbar(track, scroll, content, viewport) {
    if (content <= viewport + 1 || track.h <= 4)
        return;
    roundedRect(track, 2, (0, theme_1.withAlpha)(theme_1.C.white, 0.06), null);
    const ratio = (0, rect_1.clamp)(viewport / content, 0.04, 1);
    const thumbH = Math.max(20, track.h * ratio);
    const maxScroll = Math.max(1, content - viewport);
    const thumbY = track.y + (track.h - thumbH) * (0, rect_1.clamp)(scroll / maxScroll, 0, 1);
    roundedRect(rectAt(track.x, thumbY, track.w, thumbH), 2, (0, theme_1.withAlpha)(theme_1.C.lineStrong, 0.6), null);
}
function rectAt(x, y, w, h) {
    return { x, y, w, h };
}
function arcPoints(cx, cy, radius, start, end, segments) {
    const points = [];
    for (let i = 0; i <= segments; i += 1) {
        const angle = start + ((end - start) * i) / segments;
        points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
    }
    return points;
}
function drawSpinner(cx, cy, radius, phase, color) {
    const start = phase % (Math.PI * 2);
    efx.graphics.drawLine(arcPoints(cx, cy, radius, start, start + Math.PI * 1.45, 18), {
        color,
        lineWidth: 2,
        cap: 'square',
    });
}

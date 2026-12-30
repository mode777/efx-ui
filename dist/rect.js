"use strict";
/** Pure rectangle and numeric helpers shared by the UI kit. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.rect = rect;
exports.inset = inset;
exports.contains = contains;
exports.clamp = clamp;
exports.intersect = intersect;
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
/** Intersect two rectangles; a non-overlap becomes a zero-sized rect. */
function intersect(a, b) {
    const x = Math.max(a.x, b.x);
    const y = Math.max(a.y, b.y);
    const right = Math.min(a.x + a.w, b.x + b.w);
    const bottom = Math.min(a.y + a.h, b.y + b.h);
    return {
        x,
        y,
        w: Math.max(0, right - x),
        h: Math.max(0, bottom - y),
    };
}

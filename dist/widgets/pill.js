"use strict";
/** Small rounded status pill. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawPill = drawPill;
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
function drawPill(r, label, font, opts = {}) {
    const padding = opts.padding ?? 9;
    (0, shapes_1.roundedRect)(r, opts.radius ?? 13, opts.fill ?? theme_1.C.card, opts.stroke ?? theme_1.C.line, 1);
    (0, index_1.drawText)((0, index_1.fitText)(label, font, Math.max(0, r.w - padding * 2)), font, r.x + padding, r.y + (opts.textOffsetY ?? 3), { color: opts.textColor ?? theme_1.C.muted });
}

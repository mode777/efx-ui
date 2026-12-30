"use strict";
/** Wrapping chip/filter row. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.layoutChips = layoutChips;
exports.drawChips = drawChips;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const button_1 = require("./button");
/** Lay chips out left-to-right, wrapping inside maxW. */
function layoutChips(items, x, y, maxW, font) {
    const gap = 6;
    const h = 32;
    let cx = x;
    let cy = y;
    const laidOut = [];
    for (const item of items) {
        const width = Math.ceil((0, index_1.measureText)(font, item.label).width) + 14;
        if (cx > x && cx + width > x + maxW) {
            cx = x;
            cy += h + gap;
        }
        laidOut.push({ ...item, r: (0, rect_1.rect)(cx, cy, width, h) });
        cx += width + gap;
    }
    return { items: laidOut, height: cy - y + h };
}
/** Draw and hit-test chips. Returns the clicked key, if any. */
function drawChips(ui, chips, selectedKey, font, onSelect) {
    let chosen = null;
    for (const chip of chips) {
        const selected = chip.key === selectedKey;
        const hover = ui.hover(chip.r);
        (0, button_1.paintButton)(chip.r, chip.label, font, {
            fill: theme_1.C.card,
            hoverFill: theme_1.C.cardHover,
            selectedFill: theme_1.C.accent,
            stroke: theme_1.C.line,
            hoverStroke: theme_1.C.lineStrong,
            selectedStroke: theme_1.C.accent,
            text: theme_1.C.muted,
            selectedText: theme_1.C.darkInk,
            radius: 11,
            padding: 6,
        }, hover, false, selected);
        if (ui.button(chip.r, `chip-${chip.key}`)) {
            chosen = chip.key;
            onSelect?.(chip.key);
        }
    }
    return chosen;
}

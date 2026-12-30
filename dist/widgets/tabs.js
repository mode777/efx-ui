"use strict";
/** Equal-width tab bar. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawTabs = drawTabs;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const button_1 = require("./button");
const shapes_1 = require("../draw/shapes");
/**
 * Draw and hit-test a tab bar. Returns the active tab ID; clicking a different
 * tab calls onSelect immediately, so the underline updates on the same frame.
 */
function drawTabs(ui, r, items, selectedId, font, onSelect) {
    efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: theme_1.C.panel2 });
    (0, shapes_1.drawHLine)(r.x, r.y + r.h - 1, r.w, theme_1.C.line);
    const width = items.length > 0 ? r.w / items.length : r.w;
    let current = selectedId;
    for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        const tr = (0, rect_1.rect)(r.x + i * width, r.y, width, r.h);
        const hover = ui.hover(tr);
        (0, button_1.paintButton)(tr, item.label, font, {
            fill: current === item.id ? theme_1.C.accentWash : theme_1.C.panel2,
            hoverFill: theme_1.C.cardHover,
            selectedFill: theme_1.C.accentWash,
            selectedStroke: theme_1.C.accent,
            stroke: theme_1.C.panel2,
            text: theme_1.C.muted,
            selectedText: theme_1.C.accent,
            radius: 2,
            padding: 6,
        }, hover, false, current === item.id);
        if (ui.button(tr, `tab-${item.id}`) && current !== item.id) {
            current = item.id;
            onSelect?.(item.id);
        }
        if (current === item.id)
            (0, shapes_1.drawHLine)(tr.x + 7, r.y + r.h - 2, tr.w - 14, theme_1.C.accent);
    }
    return current;
}

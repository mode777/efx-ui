"use strict";
/** Checkbox widget with a label. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawCheckbox = drawCheckbox;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
const icons_1 = require("../draw/icons");
/** Draw and hit-test a checkbox plus label. Returns true on a click. */
function drawCheckbox(ui, id, r, checked, label, font) {
    const hover = ui.hover(r, id);
    const box = 16;
    const by = r.y + (r.h - box) / 2;
    (0, shapes_1.roundedRect)((0, rect_1.rect)(r.x, by, box, box), 3, checked ? theme_1.C.accent : (0, theme_1.withAlpha)(theme_1.C.black, 0.6), checked ? theme_1.C.accent : hover ? theme_1.C.lineStrong : theme_1.C.line, 1);
    if (checked)
        (0, icons_1.drawCheckIcon)((0, rect_1.rect)(r.x + 1, by + 1, box - 2, box - 2), theme_1.C.darkInk);
    (0, index_1.drawText)((0, index_1.fitText)(label, font, Math.max(4, r.w - box - 6)), font, r.x + box + 6, r.y + r.h / 2, { color: hover ? theme_1.C.text : checked ? theme_1.C.text : theme_1.C.muted, valign: 'middle' });
    return ui.button(r, id);
}

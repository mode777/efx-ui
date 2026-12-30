"use strict";
/** Non-blocking transient toast below the topbar. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawToast = drawToast;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
/** Draw the toast if it is still alive. Returns false when it is gone. */
function drawToast(cfg) {
    if (!cfg.message || cfg.now > cfg.until)
        return false;
    const maxW = Math.min(560, cfg.screenWidth - 32);
    const text = (0, index_1.fitText)(cfg.message, cfg.font, maxW - 24);
    const width = Math.min(maxW, (0, index_1.measureText)(cfg.font, text).width + 24);
    const r = (0, rect_1.rect)(cfg.screenWidth / 2 - width / 2, cfg.top + 12, width, 34);
    (0, shapes_1.roundedRect)(r, 8, (0, theme_1.withAlpha)(theme_1.C.panelRaised, 0.98), cfg.error ? (0, theme_1.withAlpha)(theme_1.C.danger, 0.5) : theme_1.C.lineStrong, 1);
    (0, index_1.drawText)(text, cfg.font, r.x + r.w / 2, r.y + r.h / 2, {
        color: cfg.error ? theme_1.C.danger : theme_1.C.text,
        align: 'center',
        valign: 'middle',
    });
    return true;
}

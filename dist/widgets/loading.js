"use strict";
/** Small centered loading card with spinner and progress bar. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawLoading = drawLoading;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
function drawLoading(screen, cfg) {
    efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, {
        color: (0, theme_1.withAlpha)(theme_1.C.black, 0.55),
    });
    const cardW = Math.min(320, Math.max(0, screen.w - 24));
    const cardH = 100;
    const card = (0, rect_1.rect)(screen.x + (screen.w - cardW) / 2, screen.y + (screen.h - cardH) / 2, cardW, cardH);
    (0, shapes_1.roundedRect)(card, 12, theme_1.C.panel, theme_1.C.lineStrong, 1);
    (0, shapes_1.drawSpinner)(card.x + 30, card.y + cardH / 2 - 4, 11, cfg.time * 5, theme_1.C.accent);
    (0, index_1.drawText)((0, index_1.fitText)(cfg.title, cfg.titleFont, Math.max(0, card.w - 70)), cfg.titleFont, card.x + 56, card.y + 14, { color: theme_1.C.text });
    (0, index_1.drawText)((0, index_1.fitText)(cfg.detail, cfg.detailFont, Math.max(0, card.w - 70)), cfg.detailFont, card.x + 56, card.y + 44, { color: theme_1.C.muted });
    const bar = (0, rect_1.rect)(card.x + 56, card.y + 72, card.w - 70, 4);
    (0, shapes_1.roundedRect)(bar, 2, (0, theme_1.withAlpha)(theme_1.C.white, 0.08), null);
    (0, shapes_1.roundedRect)((0, rect_1.rect)(bar.x, bar.y, bar.w * 0.4, bar.h), 2, (0, theme_1.withAlpha)(theme_1.C.accent, 0.7), null);
}

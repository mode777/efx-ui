"use strict";
/** Centered modal with a backdrop, title, close button, and body callback. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawModal = drawModal;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const icons_1 = require("../draw/icons");
const shapes_1 = require("../draw/shapes");
const icon_button_1 = require("./icon-button");
/** Draw the modal. Returns true when the backdrop or close button closed it. */
function drawModal(ui, screen, cfg) {
    efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, { color: theme_1.C.overlay });
    const cardW = Math.min(cfg.width ?? 620, screen.w - 32);
    const cardH = Math.min(cfg.height ?? 460, screen.h - 32);
    const card = (0, rect_1.rect)(screen.x + (screen.w - cardW) / 2, screen.y + (screen.h - cardH) / 2, cardW, cardH);
    (0, shapes_1.roundedRect)(card, 14, theme_1.C.panel, theme_1.C.lineStrong, 1);
    if (ui.pressed && !ui.hitAny && !(0, rect_1.contains)(card, ui.mx, ui.my)) {
        return true;
    }
    const pad = cfg.pad ?? 22;
    (0, index_1.drawText)(cfg.title, cfg.titleFont, card.x + pad, card.y + 18, { color: theme_1.C.text });
    const closeRect = (0, rect_1.rect)(card.x + card.w - pad - 26, card.y + 16, 26, 26);
    const closeClicked = (0, icon_button_1.iconButton)(ui, `${cfg.id}-close`, closeRect, {
        font: cfg.closeFont,
        style: {
            fill: theme_1.C.card,
            hoverFill: theme_1.C.dangerWash,
            stroke: theme_1.C.line,
            hoverStroke: theme_1.C.danger,
            radius: 7,
        },
        draw: icons_1.drawCloseIcon,
        color: theme_1.C.muted,
        hoverColor: theme_1.C.danger,
    });
    cfg.body(card);
    return closeClicked;
}

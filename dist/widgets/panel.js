"use strict";
/**
 * Shared library-panel scaffold: background, heading/meta/action, search,
 * chips, optional options row, and the list region.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.drawPanel = drawPanel;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
const button_1 = require("./button");
const chips_1 = require("./chips");
function drawPanel(ui, panel, cfg) {
    efx.graphics.drawRect(panel.x, panel.y, panel.w, panel.h, { color: theme_1.C.panel });
    (0, shapes_1.drawVLine)(panel.x + panel.w - 1, panel.y, panel.h, theme_1.C.line);
    const pad = cfg.pad ?? 10;
    const titleY = panel.y + 10;
    const chipsTop = panel.y + 116;
    const chips = (0, chips_1.layoutChips)(cfg.chips.items, panel.x + pad, chipsTop, panel.w - pad * 2, cfg.chips.font);
    (0, index_1.drawText)(cfg.title, cfg.titleFont, panel.x + pad, titleY, { color: theme_1.C.text });
    (0, index_1.drawText)((0, index_1.fitText)(cfg.meta, cfg.metaFont, Math.max(0, panel.w - pad * 2 - (cfg.action ? 60 : 0))), cfg.metaFont, panel.x + pad, titleY + 27, { color: theme_1.C.muted });
    if (cfg.action) {
        const actionW = cfg.action.width ?? 50;
        const actionH = cfg.action.height ?? 30;
        const actionRect = (0, rect_1.rect)(panel.x + panel.w - pad - actionW, titleY, actionW, actionH);
        const clicked = (0, button_1.drawButton)(ui, cfg.action.id, actionRect, cfg.action.label, {
            kind: cfg.action.kind ?? 'ghost',
            font: cfg.action.font,
            radius: cfg.action.radius ?? 6,
            padding: cfg.action.padding ?? 2,
        });
        if (clicked)
            cfg.action.onClick();
    }
    const searchRect = (0, rect_1.rect)(panel.x + pad, panel.y + 64, panel.w - pad * 2, 44);
    const searchFocused = cfg.textInput.draw(ui, cfg.search.id, searchRect, cfg.search.value, {
        placeholder: cfg.search.placeholder,
        font: cfg.search.font,
        maxLength: cfg.search.maxLength,
        onChange: cfg.search.onChange,
    });
    (0, chips_1.drawChips)(ui, chips.items, cfg.chips.selected, cfg.chips.font, cfg.chips.onChange);
    let listTop;
    if (cfg.options) {
        const optionsY = chipsTop + chips.height + (cfg.options.gapBefore ?? 0);
        cfg.options.draw((0, rect_1.rect)(panel.x + pad, optionsY, panel.w - pad * 2, cfg.options.height));
        listTop = optionsY + cfg.options.height + (cfg.options.gapAfter ?? 7);
    }
    else {
        listTop = chipsTop + chips.height + 8;
    }
    return {
        listRect: (0, rect_1.rect)(panel.x, listTop, panel.w, Math.max(0, panel.y + panel.h - listTop)),
        searchFocused,
        chipsHeight: chips.height,
    };
}

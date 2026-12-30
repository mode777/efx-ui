"use strict";
/** Button styling and the standard single-line button widget. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.paintButton = paintButton;
exports.drawButton = drawButton;
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
function paintButton(r, label, font, style, hover, pressed, selected = false) {
    const fill = selected
        ? style.selectedFill ?? style.hoverFill ?? style.fill ?? theme_1.C.panel2
        : pressed
            ? style.pressFill ?? style.hoverFill ?? style.fill ?? theme_1.C.panel2
            : hover
                ? style.hoverFill ?? style.fill ?? theme_1.C.panel2
                : style.fill ?? theme_1.C.panel2;
    const stroke = selected
        ? style.selectedStroke ?? style.hoverStroke ?? style.stroke ?? theme_1.C.line
        : hover
            ? style.hoverStroke ?? style.stroke ?? theme_1.C.line
            : style.stroke ?? theme_1.C.line;
    (0, shapes_1.roundedRect)(r, style.radius ?? 8, fill, stroke, 1);
    if (label !== null) {
        const padding = style.padding ?? 8;
        const align = style.align ?? 'center';
        const textColor = selected ? style.selectedText ?? theme_1.C.darkInk : style.text ?? theme_1.C.text;
        const x = align === 'left' ? r.x + padding : align === 'right' ? r.x + r.w - padding : r.x + r.w / 2;
        const fitted = (0, index_1.fitText)(label, font, Math.max(4, r.w - padding * 2));
        (0, index_1.drawText)(fitted, font, x, r.y + r.h / 2, {
            color: textColor,
            align,
            valign: 'middle',
        });
    }
}
/** Draw and hit-test a standard single-line button. */
function drawButton(ui, id, r, label, opts) {
    const hover = ui.hover(r, id);
    const pressed = hover && ui.down;
    const kind = opts.kind ?? 'default';
    const style = kind === 'primary'
        ? {
            fill: (0, theme_1.withAlpha)(theme_1.C.accent, 0.12),
            hoverFill: (0, theme_1.withAlpha)(theme_1.C.accent, 0.2),
            stroke: (0, theme_1.withAlpha)(theme_1.C.accent, 0.38),
            hoverStroke: theme_1.C.accent,
            text: theme_1.C.accent,
            radius: opts.radius ?? 8,
            padding: opts.padding ?? 8,
        }
        : kind === 'info'
            ? {
                fill: theme_1.C.card,
                hoverFill: theme_1.C.accent2Wash,
                stroke: theme_1.C.line,
                hoverStroke: (0, theme_1.withAlpha)(theme_1.C.accent2, 0.45),
                text: theme_1.C.accent2,
                radius: opts.radius ?? 8,
                padding: opts.padding ?? 8,
            }
            : kind === 'ghost'
                ? {
                    fill: theme_1.C.panelDeep,
                    hoverFill: theme_1.C.cardHover,
                    stroke: theme_1.C.line,
                    hoverStroke: theme_1.C.lineStrong,
                    text: theme_1.C.muted,
                    radius: opts.radius ?? 7,
                    padding: opts.padding ?? 8,
                }
                : {
                    fill: theme_1.C.card,
                    hoverFill: theme_1.C.cardHover,
                    stroke: theme_1.C.line,
                    hoverStroke: theme_1.C.lineStrong,
                    text: theme_1.C.text,
                    radius: opts.radius ?? 8,
                    padding: opts.padding ?? 8,
                };
    paintButton(r, label, opts.font, style, hover, pressed);
    return ui.button(r, id);
}

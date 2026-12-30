"use strict";
/** Square button with a primitive icon. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.iconButton = iconButton;
const theme_1 = require("../theme");
const button_1 = require("./button");
/** Draw and hit-test an icon button. Returns true on a press. */
function iconButton(ui, id, r, opts) {
    const hover = !opts.disabled && ui.hover(r, id);
    const pressed = hover && ui.down;
    (0, button_1.paintButton)(r, null, opts.font, opts.style, hover, pressed);
    const clicked = !opts.disabled && ui.button(r, id);
    if (clicked)
        opts.onClick?.();
    const color = hover ? opts.hoverColor ?? opts.color ?? theme_1.C.text : opts.color ?? theme_1.C.text;
    opts.draw(r, color);
    return clicked;
}

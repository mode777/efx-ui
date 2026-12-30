"use strict";
/** Continuous horizontal slider with pointer capture. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.slider = slider;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const shapes_1 = require("../draw/shapes");
function slider(ui, id, track, value, opts = {}) {
    const current = (0, rect_1.clamp)(value, 0, 1);
    const trackColor = opts.trackColor ?? (0, theme_1.withAlpha)(theme_1.C.white, 0.08);
    const fillColor = opts.fillColor ?? theme_1.C.accent;
    const knobColor = opts.knobColor ?? theme_1.C.accent;
    const knobRadius = opts.knobRadius ?? 5;
    (0, shapes_1.roundedRect)(track, 2, trackColor, null);
    if (current > 0) {
        (0, shapes_1.roundedRect)((0, rect_1.rect)(track.x, track.y, track.w * current, track.h), 2, fillColor, null);
    }
    efx.graphics.drawCircle(track.x + track.w * current, track.y + track.h / 2, knobRadius, { color: knobColor, segments: 20 });
    const padding = opts.hitPadding ?? 8;
    const hit = (0, rect_1.rect)(track.x, track.y - padding, track.w, track.h + padding * 2);
    const valueFromX = (mx) => (0, rect_1.clamp)((mx - track.x) / Math.max(1, track.w), 0, 1);
    let next = current;
    let changed = false;
    let dragging = false;
    if (!opts.disabled && ui.canInteract) {
        if (ui.press(hit, id)) {
            ui.beginCapture(id);
            next = valueFromX(ui.mx);
            changed = next !== current;
            dragging = true;
        }
        else if (ui.isCaptured(id)) {
            if (ui.down) {
                next = valueFromX(ui.mx);
                changed = next !== current;
                dragging = true;
            }
            else {
                ui.endCapture();
            }
        }
    }
    return { value: next, changed, dragging };
}

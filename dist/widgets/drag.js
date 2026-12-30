"use strict";
/** Pointer-captured drag surface for orbit, scrub, and custom handles. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Drag = void 0;
const rect_1 = require("../rect");
class Drag {
    constructor() {
        this.active = false;
        this.lastX = 0;
        this.lastY = 0;
    }
    update(ui, id, r, opts = {}) {
        let started = false;
        let ended = false;
        let dx = 0;
        let dy = 0;
        if (this.active && !ui.canInteract) {
            this.active = false;
            ended = true;
            ui.endCapture();
        }
        if (!this.active) {
            const canStart = !opts.disabled
                && !opts.blockStart
                && ui.canInteract
                && ui.pressed
                && (0, rect_1.contains)(r, ui.mx, ui.my)
                && (!opts.requireNoHit || !ui.hitAny);
            if (canStart) {
                this.active = true;
                started = true;
                this.lastX = ui.mx;
                this.lastY = ui.my;
                ui.beginCapture(id);
            }
        }
        if (this.active) {
            if (ui.down) {
                dx = ui.mx - this.lastX;
                dy = ui.my - this.lastY;
                this.lastX = ui.mx;
                this.lastY = ui.my;
            }
            else {
                this.active = false;
                ended = true;
                ui.endCapture();
            }
        }
        return { active: this.active, started, ended, dx, dy, x: ui.mx, y: ui.my };
    }
}
exports.Drag = Drag;

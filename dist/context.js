"use strict";
/**
 * Per-frame UI context: input snapshot, hit testing, focus, pointer capture,
 * layers, and the clip stack.
 *
 * Widgets still draw and hit-test immediately. The context only retains the
 * interaction state that must survive between frames (focus and active IDs).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ui = void 0;
const rect_1 = require("./rect");
const input_1 = require("./input");
/**
 * Per-frame input state. Buttons return true on the press edge; drag surfaces
 * (timeline, camera orbit) query `down` directly.
 */
class Ui {
    constructor() {
        this.mx = 0;
        this.my = 0;
        this.pressed = false;
        this.released = false;
        this.down = false;
        this.wheelY = 0;
        this.time = 0;
        this.focusId = null;
        this.hitAny = false;
        this.enabled = true;
        /** Widget under the pointer this frame, when its ID is supplied. */
        this.hotId = null;
        /** Widget holding the pointer or keyboard activation. */
        this.activeId = null;
        /** Widget receiving drag moves outside its own rectangle. */
        this.captureId = null;
        /** True while a text field owns the keyboard. */
        this.keyboardCaptured = false;
        this.layers = [];
        this.blockingRegions = [];
        this.nextBlockingRegions = [];
        this.clipStack = [];
        this.baseInputEnabled = true;
    }
    beginFrame(snapshot = (0, input_1.snapshotInput)()) {
        this.mx = snapshot.mx;
        this.my = snapshot.my;
        this.pressed = snapshot.pressed;
        this.released = snapshot.released;
        this.down = snapshot.down;
        this.wheelY = snapshot.wheelY;
        this.time = snapshot.time;
        this.hitAny = false;
        this.hotId = null;
        this.layers.length = 0;
        this.blockingRegions = this.nextBlockingRegions;
        this.nextBlockingRegions = [];
        this.clipStack.length = 0;
        this.baseInputEnabled = true;
        this.keyboardCaptured = this.focusId !== null;
    }
    endFrame() {
        if (this.pressed && !this.hitAny)
            this.focusId = null;
        if (this.released) {
            this.activeId = null;
            this.captureId = null;
        }
        this.keyboardCaptured = this.focusId !== null;
    }
    hover(r, id) {
        if (!this.inputAllowed() || this.pointerBlocked())
            return false;
        const hit = (0, rect_1.contains)(r, this.mx, this.my);
        if (hit && id !== undefined)
            this.hotId = id;
        return hit;
    }
    /** Register a press on any interactive region. */
    press(r, id) {
        if (!this.inputAllowed() || !this.pressed || this.pointerBlocked())
            return false;
        if (!(0, rect_1.contains)(r, this.mx, this.my))
            return false;
        this.hitAny = true;
        if (id !== undefined)
            this.activeId = id;
        return true;
    }
    /** Standard button behavior: true on the press edge inside the rect. */
    button(r, id) {
        if (!this.press(r, id))
            return false;
        this.focus(null);
        return true;
    }
    focused(id) {
        return this.focusId === id;
    }
    focus(id) {
        this.focusId = id;
        this.keyboardCaptured = id !== null;
    }
    /**
     * Turn input for the base (non-overlay) UI on or off. Turn it off before
     * drawing lower layers, then open an interactive layer for an overlay.
     */
    setBaseInputEnabled(enabled) {
        this.baseInputEnabled = enabled;
    }
    /**
     * Begin an input layer. A blocking layer registers its region for the next
     * frame, so lower-layer widgets are suppressed once the overlay has drawn
     * once. An interactive layer keeps its own widgets live while base input is
     * disabled.
     */
    beginLayer(id, opts = {}) {
        this.layers.push({
            id,
            blocking: opts.blocking ?? false,
            interactive: opts.interactive ?? false,
        });
        if (opts.blocking && opts.blockRect) {
            this.nextBlockingRegions.push({ layerId: id, r: { ...opts.blockRect } });
        }
    }
    endLayer() {
        this.layers.pop();
    }
    /** Intersect a new clip with the current one and apply it to EFX. */
    pushClip(r) {
        this.clipStack.push(r);
        this.applyClip();
    }
    /** Restore the previous clip rectangle. */
    popClip() {
        this.clipStack.pop();
        this.applyClip();
    }
    beginCapture(id) {
        this.captureId = id;
        this.activeId = id;
    }
    endCapture() {
        this.captureId = null;
        this.activeId = null;
    }
    isCaptured(id) {
        return this.captureId === id;
    }
    /** True when the current layer may receive input. */
    get canInteract() {
        return this.inputAllowed();
    }
    /** True when input is currently suppressed for this layer. */
    get inputBlocked() {
        return this.pointerBlocked()
            || (!this.baseInputEnabled && !this.currentLayerInteractive());
    }
    currentLayer() {
        return this.layers.length > 0 ? this.layers[this.layers.length - 1] : null;
    }
    currentLayerId() {
        return this.currentLayer()?.id ?? null;
    }
    currentLayerInteractive() {
        return this.currentLayer()?.interactive ?? false;
    }
    inputAllowed() {
        return this.enabled && (this.baseInputEnabled || this.currentLayerInteractive());
    }
    pointerBlocked() {
        const top = this.currentLayerId();
        for (const region of this.blockingRegions) {
            if (region.layerId !== top && (0, rect_1.contains)(region.r, this.mx, this.my))
                return true;
        }
        return false;
    }
    applyClip() {
        let result = null;
        for (const clip of this.clipStack) {
            if (!clip)
                continue;
            result = result ? (0, rect_1.intersect)(result, clip) : { ...clip };
        }
        efx.graphics.setClipRect(result);
    }
}
exports.Ui = Ui;

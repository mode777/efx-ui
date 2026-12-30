"use strict";
/**
 * Controlled single-line text field with focus, caret, and hold-to-delete.
 *
 * The app owns the value; the field owns transient editing state. Register a
 * field every frame with `draw`; route character events through `handleChar`
 * and call `update` from the frame update hook for key-repeat deletion.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextInput = void 0;
const rect_1 = require("../rect");
const theme_1 = require("../theme");
const index_1 = require("../text/index");
const shapes_1 = require("../draw/shapes");
const icons_1 = require("../draw/icons");
class TextInput {
    constructor() {
        this.fields = new Map();
        this.deleteHeld = false;
        this.deleteHoldTime = 0;
        this.deleteRepeatTime = 0;
    }
    /**
     * Draw and hit-test a field. Returns true when the field was just focused
     * by a press, so the app can reset its scroll position.
     */
    draw(ui, id, r, value, opts) {
        const focused = ui.focused(id);
        const hover = ui.hover(r, id);
        const stroke = focused ? (0, theme_1.withAlpha)(theme_1.C.accent, 0.55) : hover ? theme_1.C.lineStrong : theme_1.C.line;
        (0, shapes_1.roundedRect)(r, 9, theme_1.C.panelDeep, stroke, 1);
        if (focused) {
            efx.graphics.drawRect(r.x, r.y - 1, r.w, 1, {
                color: (0, theme_1.withAlpha)(theme_1.C.accent, 0.25),
            });
        }
        (0, icons_1.drawSearchIcon)(r.x + 15, r.y + r.h / 2, 5, focused ? theme_1.C.accent : theme_1.C.dim);
        const textX = r.x + 28;
        const maxW = r.w - 38;
        const shown = value.length === 0
            ? ''
            : focused
                ? (0, index_1.fitTail)(value, opts.font, maxW)
                : (0, index_1.fitText)(value, opts.font, maxW);
        if (shown.length > 0) {
            (0, index_1.drawText)(shown, opts.font, textX, r.y + r.h / 2, {
                color: theme_1.C.text,
                valign: 'middle',
            });
        }
        else {
            (0, index_1.drawText)((0, index_1.fitText)(opts.placeholder, opts.font, maxW), opts.font, textX, r.y + r.h / 2, {
                color: theme_1.C.dim,
                valign: 'middle',
            });
        }
        if (focused && Math.floor(ui.time * 2) % 2 === 0) {
            const caretX = textX + (shown.length > 0 ? (0, index_1.measureText)(opts.font, shown).width : 0) + 1;
            if (caretX < r.x + r.w - 6) {
                efx.graphics.drawRect(caretX, r.y + 8, 1, r.h - 16, { color: theme_1.C.accent });
            }
        }
        let state = this.fields.get(id);
        if (!state) {
            state = { value, cursor: value.length, opts };
            this.fields.set(id, state);
        }
        state.value = value;
        state.opts = opts;
        state.cursor = (0, rect_1.clamp)(state.cursor, 0, value.length);
        if (ui.press(r, id)) {
            ui.focus(id);
            state.cursor = value.length;
            this.resetDelete();
            return true;
        }
        return false;
    }
    /** Route a decoded character event to the focused field. */
    handleChar(ui, char) {
        if (!ui.canInteract || !ui.focusId)
            return false;
        if (!char || char === '\n' || char === '\r' || char === '\t')
            return false;
        const state = this.fields.get(ui.focusId);
        if (!state)
            return false;
        const max = state.opts.maxLength ?? 48;
        if (state.value.length >= max)
            return false;
        const cursor = (0, rect_1.clamp)(state.cursor, 0, state.value.length);
        const next = `${state.value.slice(0, cursor)}${char}${state.value.slice(cursor)}`;
        state.value = next;
        state.cursor = cursor + char.length;
        state.opts.onChange?.(next);
        return true;
    }
    /**
     * Poll the delete keys for hold-to-repeat. macOS reports the main Delete key
     * as either backspace or delete depending on the keyboard.
     */
    update(ui, dt) {
        if (!ui.canInteract || !ui.focusId) {
            this.resetDelete();
            return;
        }
        const state = this.fields.get(ui.focusId);
        if (!state) {
            this.resetDelete();
            return;
        }
        const held = efx.keyboard.isDown('backspace') || efx.keyboard.isDown('delete');
        if (!held) {
            this.resetDelete();
            return;
        }
        if (!this.deleteHeld) {
            this.deleteHeld = true;
            this.deleteHoldTime = 0;
            this.deleteRepeatTime = 0;
            this.deleteAtCursor(state);
            return;
        }
        this.deleteHoldTime += dt;
        if (this.deleteHoldTime < 0.35)
            return;
        this.deleteRepeatTime += dt;
        while (this.deleteRepeatTime >= 0.045) {
            this.deleteRepeatTime -= 0.045;
            this.deleteAtCursor(state);
        }
    }
    /** Drop transient deletion state without clearing the value. */
    blur() {
        this.resetDelete();
    }
    deleteAtCursor(state) {
        if (state.cursor <= 0 || state.value.length === 0)
            return;
        const cursor = (0, rect_1.clamp)(state.cursor, 1, state.value.length);
        const next = `${state.value.slice(0, cursor - 1)}${state.value.slice(cursor)}`;
        state.value = next;
        state.cursor = cursor - 1;
        state.opts.onChange?.(next);
    }
    resetDelete() {
        this.deleteHeld = false;
        this.deleteHoldTime = 0;
        this.deleteRepeatTime = 0;
    }
}
exports.TextInput = TextInput;

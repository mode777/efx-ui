"use strict";
/**
 * Scroll container that owns an ID-keyed offset, wheel handling, clipping,
 * and the scrollbar. The app still owns the rows and their item height.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrollView = exports.ScrollViewFrame = void 0;
const rect_1 = require("../rect");
const shapes_1 = require("../draw/shapes");
class ScrollViewFrame {
    constructor(ui, id, rect, offset, contentHeight) {
        this.ui = ui;
        this.id = id;
        this.rect = rect;
        this.offset = offset;
        this.contentHeight = contentHeight;
    }
    get maxScroll() {
        return Math.max(0, this.contentHeight - this.rect.h);
    }
    /** Clip-aware hover: the pointer must be inside the viewport. */
    hover(r) {
        return (0, rect_1.contains)(this.rect, this.ui.mx, this.ui.my) && this.ui.hover(r);
    }
    /** Clip-aware press handling for rows and cards. */
    button(r, id) {
        return (0, rect_1.contains)(this.rect, this.ui.mx, this.ui.my) && this.ui.button(r, id);
    }
    /** Fixed-height virtualization range, with one row of overscan per side. */
    visibleRange(itemHeight, count) {
        if (itemHeight <= 0 || count <= 0)
            return { start: 0, end: 0 };
        const start = Math.max(0, Math.floor(this.offset / itemHeight) - 1);
        const end = Math.min(count, Math.ceil((this.offset + this.rect.h) / itemHeight) + 1);
        return { start, end };
    }
    rowTop(index, itemHeight) {
        return this.rect.y + index * itemHeight - this.offset;
    }
    /** Restore the previous clip and draw the scrollbar. */
    end() {
        this.ui.popClip();
        (0, shapes_1.drawScrollbar)((0, rect_1.rect)(this.rect.x + this.rect.w - 7, this.rect.y + 4, 4, this.rect.h - 8), this.offset, this.contentHeight, this.rect.h);
    }
}
exports.ScrollViewFrame = ScrollViewFrame;
class ScrollView {
    constructor() {
        this.offsets = new Map();
    }
    begin(ui, id, r, opts) {
        const max = Math.max(0, opts.contentHeight - r.h);
        let offset = (0, rect_1.clamp)(this.offsets.get(id) ?? 0, 0, max);
        if (ui.canInteract && ui.wheelY !== 0 && (0, rect_1.contains)(r, ui.mx, ui.my) && max > 0) {
            offset = (0, rect_1.clamp)(offset - ui.wheelY * (opts.wheelStep ?? 52), 0, max);
            ui.wheelY = 0;
        }
        this.offsets.set(id, offset);
        ui.pushClip(r);
        return new ScrollViewFrame(ui, id, r, offset, opts.contentHeight);
    }
    reset(id) {
        this.offsets.set(id, 0);
    }
    scrollTo(id, offset) {
        this.offsets.set(id, Math.max(0, offset));
    }
    resetAll() {
        this.offsets.clear();
    }
}
exports.ScrollView = ScrollView;

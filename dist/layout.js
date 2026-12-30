"use strict";
/** Minimal stack layout helpers: rows, columns, remaining space, alignment. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stack = void 0;
exports.column = column;
exports.row = row;
exports.alignRect = alignRect;
class Stack {
    constructor(r, axis, opts = {}) {
        this.cursor = 0;
        const pad = opts.pad ?? 0;
        this.x = r.x + pad;
        this.y = r.y + pad;
        this.w = Math.max(0, r.w - pad * 2);
        this.h = Math.max(0, r.h - pad * 2);
        this.axis = axis;
        this.gap = opts.gap ?? 0;
    }
    get remaining() {
        return Math.max(0, (this.axis === 'vertical' ? this.h : this.w) - this.cursor);
    }
    take(size) {
        const available = this.axis === 'vertical' ? this.h : this.w;
        const used = Math.max(0, Math.min(size, available - this.cursor));
        const r = this.axis === 'vertical'
            ? { x: this.x, y: this.y + this.cursor, w: this.w, h: used }
            : { x: this.x + this.cursor, y: this.y, w: used, h: this.h };
        this.cursor += used + (used > 0 ? this.gap : 0);
        return r;
    }
    takeRemaining() {
        return this.take(this.remaining);
    }
}
exports.Stack = Stack;
function column(r, opts) {
    return new Stack(r, 'vertical', opts);
}
function row(r, opts) {
    return new Stack(r, 'horizontal', opts);
}
/** Align a one-dimensional size inside a container, keeping the cross axis. */
function alignRect(outer, size, axis, align) {
    if (axis === 'vertical') {
        const h = Math.max(0, Math.min(size, outer.h));
        const y = align === 'start'
            ? outer.y
            : align === 'end'
                ? outer.y + outer.h - h
                : outer.y + (outer.h - h) / 2;
        return { x: outer.x, y, w: outer.w, h };
    }
    const w = Math.max(0, Math.min(size, outer.w));
    const x = align === 'start'
        ? outer.x
        : align === 'end'
            ? outer.x + outer.w - w
            : outer.x + (outer.w - w) / 2;
    return { x, y: outer.y, w, h: outer.h };
}

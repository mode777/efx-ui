"use strict";
/** Pure text-fitting helpers with an injected width measurement. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.fitTextWith = fitTextWith;
exports.fitTailWith = fitTailWith;
/** Truncate text to fit a width, appending `...` when necessary. */
function fitTextWith(value, maxWidth, measure) {
    if (maxWidth <= 0 || value.length === 0)
        return '';
    if (measure(value) <= maxWidth)
        return value;
    let low = 0;
    let high = value.length;
    while (low < high) {
        const mid = Math.ceil((low + high) / 2);
        const candidate = `${value.slice(0, mid).trimEnd()}...`;
        if (measure(candidate) <= maxWidth) {
            low = mid;
        }
        else {
            high = mid - 1;
        }
    }
    return `${value.slice(0, low).trimEnd()}...`;
}
/** Keep the tail of a string visible. */
function fitTailWith(value, maxWidth, measure) {
    if (measure(value) <= maxWidth)
        return value;
    let start = 0;
    while (start < value.length - 1) {
        const candidate = `...${value.slice(start)}`;
        if (measure(candidate) <= maxWidth)
            return candidate;
        start += 1;
    }
    return value.slice(-1);
}

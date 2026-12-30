"use strict";
/** Formatting helpers shared by UI widgets. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatInt = formatInt;
function formatInt(value) {
    const rounded = Math.max(0, Math.round(value));
    const digits = String(rounded);
    let out = '';
    for (let i = 0; i < digits.length; i += 1) {
        if (i > 0 && (digits.length - i) % 3 === 0)
            out += ',';
        out += digits[i];
    }
    return out;
}

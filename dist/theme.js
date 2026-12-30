"use strict";
/** Color helpers and the default studio palette. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.C = void 0;
exports.hexColor = hexColor;
exports.withAlpha = withAlpha;
exports.mix = mix;
function hexColor(hex, alpha = 1) {
    return [
        ((hex >> 16) & 0xff) / 255,
        ((hex >> 8) & 0xff) / 255,
        (hex & 0xff) / 255,
        alpha,
    ];
}
function withAlpha(color, alpha) {
    return [color[0], color[1], color[2], alpha];
}
function mix(a, b, t) {
    const aa = a.length > 3 ? a[3] : 1;
    const ba = b.length > 3 ? b[3] : 1;
    return [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        aa + (ba - aa) * t,
    ];
}
/** The palette mirrors the source Three.js lab's dark teal/blue studio look. */
exports.C = {
    bg: hexColor(0x080c12),
    bgSoft: hexColor(0x0d141d),
    panel: hexColor(0x0f1722),
    panel2: hexColor(0x121c28),
    panelRaised: hexColor(0x121c28),
    panelDeep: hexColor(0x0a1018),
    stage: hexColor(0x080d13),
    stageTop: hexColor(0x0c141d),
    line: hexColor(0x94aec9, 0.14),
    lineStrong: hexColor(0x94aec9, 0.28),
    lineFaint: hexColor(0x94aec9, 0.07),
    text: hexColor(0xe8eef5),
    muted: hexColor(0x8fa0b3),
    dim: hexColor(0x64768a),
    accent: hexColor(0x56d6c9),
    accent2: hexColor(0x7aa2ff),
    amber: hexColor(0xf1b867),
    danger: hexColor(0xff7b86),
    black: hexColor(0x000000),
    white: hexColor(0xffffff),
    darkInk: hexColor(0x061016),
    card: hexColor(0xffffff, 0.024),
    cardHover: hexColor(0xffffff, 0.055),
    accentWash: hexColor(0x56d6c9, 0.14),
    accent2Wash: hexColor(0x7aa2ff, 0.15),
    amberWash: hexColor(0xf1b867, 0.15),
    dangerWash: hexColor(0xff7b86, 0.14),
    overlay: hexColor(0x03070b, 0.68),
};

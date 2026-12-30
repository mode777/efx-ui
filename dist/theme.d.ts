/** Color helpers and the default studio palette. */
export declare function hexColor(hex: number, alpha?: number): Color;
export declare function withAlpha(color: Color, alpha: number): Color;
export declare function mix(a: Color, b: Color, t: number): Color;
/** The palette mirrors the source Three.js lab's dark teal/blue studio look. */
export declare const C: {
    bg: Color;
    bgSoft: Color;
    panel: Color;
    panel2: Color;
    panelRaised: Color;
    panelDeep: Color;
    stage: Color;
    stageTop: Color;
    line: Color;
    lineStrong: Color;
    lineFaint: Color;
    text: Color;
    muted: Color;
    dim: Color;
    accent: Color;
    accent2: Color;
    amber: Color;
    danger: Color;
    black: Color;
    white: Color;
    darkInk: Color;
    card: Color;
    cardHover: Color;
    accentWash: Color;
    accent2Wash: Color;
    amberWash: Color;
    dangerWash: Color;
    overlay: Color;
};

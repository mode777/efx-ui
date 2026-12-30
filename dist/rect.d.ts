/** Pure rectangle and numeric helpers shared by the UI kit. */
export interface Rect {
    x: number;
    y: number;
    w: number;
    h: number;
}
export declare function rect(x: number, y: number, w: number, h: number): Rect;
export declare function inset(r: Rect, amount: number): Rect;
export declare function contains(r: Rect, x: number, y: number): boolean;
export declare function clamp(value: number, min: number, max: number): number;
/** Intersect two rectangles; a non-overlap becomes a zero-sized rect. */
export declare function intersect(a: Rect, b: Rect): Rect;

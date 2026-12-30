/** Pure text-fitting helpers with an injected width measurement. */
export type MeasureWidth = (value: string) => number;
/** Truncate text to fit a width, appending `...` when necessary. */
export declare function fitTextWith(value: string, maxWidth: number, measure: MeasureWidth): string;
/** Keep the tail of a string visible. */
export declare function fitTailWith(value: string, maxWidth: number, measure: MeasureWidth): string;

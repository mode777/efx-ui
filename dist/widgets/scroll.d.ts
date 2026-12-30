/**
 * Scroll container that owns an ID-keyed offset, wheel handling, clipping,
 * and the scrollbar. The app still owns the rows and their item height.
 */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface ScrollViewOptions {
    contentHeight: number;
    wheelStep?: number;
}
export declare class ScrollViewFrame {
    private readonly ui;
    readonly id: string;
    readonly rect: Rect;
    readonly offset: number;
    readonly contentHeight: number;
    constructor(ui: Ui, id: string, rect: Rect, offset: number, contentHeight: number);
    get maxScroll(): number;
    /** Clip-aware hover: the pointer must be inside the viewport. */
    hover(r: Rect): boolean;
    /** Clip-aware press handling for rows and cards. */
    button(r: Rect, id?: string): boolean;
    /** Fixed-height virtualization range, with one row of overscan per side. */
    visibleRange(itemHeight: number, count: number): {
        start: number;
        end: number;
    };
    rowTop(index: number, itemHeight: number): number;
    /** Restore the previous clip and draw the scrollbar. */
    end(): void;
}
export declare class ScrollView {
    private offsets;
    begin(ui: Ui, id: string, r: Rect, opts: ScrollViewOptions): ScrollViewFrame;
    reset(id: string): void;
    scrollTo(id: string, offset: number): void;
    resetAll(): void;
}

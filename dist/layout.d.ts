/** Minimal stack layout helpers: rows, columns, remaining space, alignment. */
import { Rect } from './rect';
export type StackAxis = 'vertical' | 'horizontal';
export type CrossAlign = 'start' | 'center' | 'end';
export interface StackOptions {
    pad?: number;
    gap?: number;
}
export declare class Stack {
    readonly x: number;
    readonly y: number;
    readonly w: number;
    readonly h: number;
    private readonly axis;
    private readonly gap;
    private cursor;
    constructor(r: Rect, axis: StackAxis, opts?: StackOptions);
    get remaining(): number;
    take(size: number): Rect;
    takeRemaining(): Rect;
}
export declare function column(r: Rect, opts?: StackOptions): Stack;
export declare function row(r: Rect, opts?: StackOptions): Stack;
/** Align a one-dimensional size inside a container, keeping the cross axis. */
export declare function alignRect(outer: Rect, size: number, axis: StackAxis, align: CrossAlign): Rect;

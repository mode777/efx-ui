/** Pointer-captured drag surface for orbit, scrub, and custom handles. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface DragOptions {
    /** Only start when no widget has consumed the press. */
    requireNoHit?: boolean;
    /** Suppress starting this frame without ending an active drag. */
    blockStart?: boolean;
    disabled?: boolean;
}
export interface DragState {
    active: boolean;
    started: boolean;
    ended: boolean;
    dx: number;
    dy: number;
    x: number;
    y: number;
}
export declare class Drag {
    private active;
    private lastX;
    private lastY;
    update(ui: Ui, id: string, r: Rect, opts?: DragOptions): DragState;
}

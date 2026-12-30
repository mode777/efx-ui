/** Continuous horizontal slider with pointer capture. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface SliderOptions {
    /** Extra vertical hit area above and below the track. */
    hitPadding?: number;
    knobRadius?: number;
    trackColor?: Color;
    fillColor?: Color;
    knobColor?: Color;
    disabled?: boolean;
}
export interface SliderResult {
    /** Normalized value in 0..1 after this frame's input. */
    value: number;
    changed: boolean;
    dragging: boolean;
}
export declare function slider(ui: Ui, id: string, track: Rect, value: number, opts?: SliderOptions): SliderResult;

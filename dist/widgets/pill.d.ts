/** Small rounded status pill. */
import { Rect } from '../rect';
export interface PillOptions {
    fill?: Color;
    stroke?: Color;
    textColor?: Color;
    radius?: number;
    padding?: number;
    textOffsetY?: number;
}
export declare function drawPill(r: Rect, label: string, font: EfxFont, opts?: PillOptions): void;

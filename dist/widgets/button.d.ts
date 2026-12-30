/** Button styling and the standard single-line button widget. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface PaintStyle {
    fill?: Color;
    hoverFill?: Color;
    pressFill?: Color;
    selectedFill?: Color;
    stroke?: Color;
    hoverStroke?: Color;
    selectedStroke?: Color;
    text?: Color;
    selectedText?: Color;
    radius?: number;
    align?: 'left' | 'center' | 'right';
    padding?: number;
}
export declare function paintButton(r: Rect, label: string | null, font: EfxFont, style: PaintStyle, hover: boolean, pressed: boolean, selected?: boolean): void;
export interface DrawButtonOptions {
    kind?: 'default' | 'primary' | 'ghost' | 'info';
    font: EfxFont;
    radius?: number;
    padding?: number;
}
/** Draw and hit-test a standard single-line button. */
export declare function drawButton(ui: Ui, id: string, r: Rect, label: string, opts: DrawButtonOptions): boolean;

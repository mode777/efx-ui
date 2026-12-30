/** Square button with a primitive icon. */
import { Rect } from '../rect';
import { PaintStyle } from './button';
import { Ui } from '../context';
export interface IconButtonOptions {
    font: EfxFont;
    style: PaintStyle;
    draw: (r: Rect, color: Color) => void;
    /** Called after the click edge and before the icon is painted. */
    onClick?: () => void;
    color?: Color;
    hoverColor?: Color;
    disabled?: boolean;
}
/** Draw and hit-test an icon button. Returns true on a press. */
export declare function iconButton(ui: Ui, id: string, r: Rect, opts: IconButtonOptions): boolean;

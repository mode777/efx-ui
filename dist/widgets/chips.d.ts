/** Wrapping chip/filter row. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface ChipItem {
    key: string;
    label: string;
}
export interface ChipSpec extends ChipItem {
    r: Rect;
}
/** Lay chips out left-to-right, wrapping inside maxW. */
export declare function layoutChips(items: ChipItem[], x: number, y: number, maxW: number, font: EfxFont): {
    items: ChipSpec[];
    height: number;
};
/** Draw and hit-test chips. Returns the clicked key, if any. */
export declare function drawChips(ui: Ui, chips: ChipSpec[], selectedKey: string, font: EfxFont, onSelect?: (key: string) => void): string | null;

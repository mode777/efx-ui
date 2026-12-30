/** Equal-width tab bar. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface TabItem {
    id: string;
    label: string;
}
/**
 * Draw and hit-test a tab bar. Returns the active tab ID; clicking a different
 * tab calls onSelect immediately, so the underline updates on the same frame.
 */
export declare function drawTabs(ui: Ui, r: Rect, items: TabItem[], selectedId: string, font: EfxFont, onSelect?: (id: string) => void): string;

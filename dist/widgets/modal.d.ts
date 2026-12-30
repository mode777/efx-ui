/** Centered modal with a backdrop, title, close button, and body callback. */
import { Rect } from '../rect';
import { Ui } from '../context';
export interface ModalConfig {
    id: string;
    title: string;
    titleFont: EfxFont;
    closeFont: EfxFont;
    width?: number;
    height?: number;
    pad?: number;
    body: (card: Rect) => void;
}
/** Draw the modal. Returns true when the backdrop or close button closed it. */
export declare function drawModal(ui: Ui, screen: Rect, cfg: ModalConfig): boolean;

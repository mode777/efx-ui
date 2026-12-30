/** Small centered loading card with spinner and progress bar. */
import { Rect } from '../rect';
export interface LoadingConfig {
    title: string;
    detail: string;
    titleFont: EfxFont;
    detailFont: EfxFont;
    time: number;
}
export declare function drawLoading(screen: Rect, cfg: LoadingConfig): void;

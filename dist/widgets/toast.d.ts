/** Non-blocking transient toast below the topbar. */
export interface ToastConfig {
    message: string;
    error: boolean;
    until: number;
    now: number;
    font: EfxFont;
    screenWidth: number;
    top: number;
}
/** Draw the toast if it is still alive. Returns false when it is gone. */
export declare function drawToast(cfg: ToastConfig): boolean;

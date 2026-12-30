/** Non-blocking transient toast below the topbar. */

import { rect } from '../rect';
import { C, withAlpha } from '../theme';
import { drawText, fitText, measureText } from '../text/index';
import { roundedRect } from '../draw/shapes';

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
export function drawToast(cfg: ToastConfig): boolean {
  if (!cfg.message || cfg.now > cfg.until) return false;
  const maxW = Math.min(560, cfg.screenWidth - 32);
  const text = fitText(cfg.message, cfg.font, maxW - 24);
  const width = Math.min(maxW, measureText(cfg.font, text).width + 24);
  const r = rect(
    cfg.screenWidth / 2 - width / 2,
    cfg.top + 12,
    width,
    34,
  );
  roundedRect(
    r,
    8,
    withAlpha(C.panelRaised, 0.98),
    cfg.error ? withAlpha(C.danger, 0.5) : C.lineStrong,
    1,
  );
  drawText(text, cfg.font, r.x + r.w / 2, r.y + r.h / 2, {
    color: cfg.error ? C.danger : C.text,
    align: 'center',
    valign: 'middle',
  });
  return true;
}

/** Small centered loading card with spinner and progress bar. */

import { rect, Rect } from '../rect';
import { C, withAlpha } from '../theme';
import { drawText, fitText } from '../text/index';
import { roundedRect, drawSpinner } from '../draw/shapes';

export interface LoadingConfig {
  title: string;
  detail: string;
  titleFont: EfxFont;
  detailFont: EfxFont;
  time: number;
}

export function drawLoading(screen: Rect, cfg: LoadingConfig): void {
  efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, {
    color: withAlpha(C.black, 0.55),
  });
  const cardW = Math.min(320, Math.max(0, screen.w - 24));
  const cardH = 100;
  const card = rect(
    screen.x + (screen.w - cardW) / 2,
    screen.y + (screen.h - cardH) / 2,
    cardW,
    cardH,
  );
  roundedRect(card, 12, C.panel, C.lineStrong, 1);
  drawSpinner(card.x + 30, card.y + cardH / 2 - 4, 11, cfg.time * 5, C.accent);
  drawText(
    fitText(cfg.title, cfg.titleFont, Math.max(0, card.w - 70)),
    cfg.titleFont,
    card.x + 56,
    card.y + 14,
    { color: C.text },
  );
  drawText(
    fitText(cfg.detail, cfg.detailFont, Math.max(0, card.w - 70)),
    cfg.detailFont,
    card.x + 56,
    card.y + 44,
    { color: C.muted },
  );
  const bar = rect(card.x + 56, card.y + 72, card.w - 70, 4);
  roundedRect(bar, 2, withAlpha(C.white, 0.08), null);
  roundedRect(rect(bar.x, bar.y, bar.w * 0.4, bar.h), 2, withAlpha(C.accent, 0.7), null);
}

/** Centered modal with a backdrop, title, close button, and body callback. */

import { contains, rect, Rect } from '../rect';
import { C } from '../theme';
import { drawText } from '../text/index';
import { drawCloseIcon } from '../draw/icons';
import { roundedRect } from '../draw/shapes';
import { iconButton } from './icon-button';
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
export function drawModal(ui: Ui, screen: Rect, cfg: ModalConfig): boolean {
  efx.graphics.drawRect(screen.x, screen.y, screen.w, screen.h, { color: C.overlay });
  const cardW = Math.min(cfg.width ?? 620, screen.w - 32);
  const cardH = Math.min(cfg.height ?? 460, screen.h - 32);
  const card = rect(
    screen.x + (screen.w - cardW) / 2,
    screen.y + (screen.h - cardH) / 2,
    cardW,
    cardH,
  );
  roundedRect(card, 14, C.panel, C.lineStrong, 1);

  if (ui.pressed && !ui.hitAny && !contains(card, ui.mx, ui.my)) {
    return true;
  }

  const pad = cfg.pad ?? 22;
  drawText(cfg.title, cfg.titleFont, card.x + pad, card.y + 18, { color: C.text });

  const closeRect = rect(card.x + card.w - pad - 26, card.y + 16, 26, 26);
  const closeClicked = iconButton(ui, `${cfg.id}-close`, closeRect, {
    font: cfg.closeFont,
    style: {
      fill: C.card,
      hoverFill: C.dangerWash,
      stroke: C.line,
      hoverStroke: C.danger,
      radius: 7,
    },
    draw: drawCloseIcon,
    color: C.muted,
    hoverColor: C.danger,
  });

  cfg.body(card);
  return closeClicked;
}

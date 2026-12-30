/** Small rounded status pill. */

import { Rect } from '../rect';
import { C } from '../theme';
import { drawText, fitText } from '../text/index';
import { roundedRect } from '../draw/shapes';

export interface PillOptions {
  fill?: Color;
  stroke?: Color;
  textColor?: Color;
  radius?: number;
  padding?: number;
  textOffsetY?: number;
}

export function drawPill(
  r: Rect,
  label: string,
  font: EfxFont,
  opts: PillOptions = {},
): void {
  const padding = opts.padding ?? 9;
  roundedRect(r, opts.radius ?? 13, opts.fill ?? C.card, opts.stroke ?? C.line, 1);
  drawText(
    fitText(label, font, Math.max(0, r.w - padding * 2)),
    font,
    r.x + padding,
    r.y + (opts.textOffsetY ?? 3),
    { color: opts.textColor ?? C.muted },
  );
}

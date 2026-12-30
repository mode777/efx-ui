/** Button styling and the standard single-line button widget. */

import { Rect } from '../rect';
import { C, withAlpha } from '../theme';
import { drawText, fitText } from '../text/index';
import { roundedRect } from '../draw/shapes';
import { Ui } from '../context';

export interface PaintStyle {
  fill?: Color;
  hoverFill?: Color;
  pressFill?: Color;
  selectedFill?: Color;
  stroke?: Color;
  hoverStroke?: Color;
  selectedStroke?: Color;
  text?: Color;
  selectedText?: Color;
  radius?: number;
  align?: 'left' | 'center' | 'right';
  padding?: number;
}

export function paintButton(
  r: Rect,
  label: string | null,
  font: EfxFont,
  style: PaintStyle,
  hover: boolean,
  pressed: boolean,
  selected = false,
): void {
  const fill = selected
    ? style.selectedFill ?? style.hoverFill ?? style.fill ?? C.panel2
    : pressed
      ? style.pressFill ?? style.hoverFill ?? style.fill ?? C.panel2
      : hover
        ? style.hoverFill ?? style.fill ?? C.panel2
        : style.fill ?? C.panel2;
  const stroke = selected
    ? style.selectedStroke ?? style.hoverStroke ?? style.stroke ?? C.line
    : hover
      ? style.hoverStroke ?? style.stroke ?? C.line
      : style.stroke ?? C.line;
  roundedRect(r, style.radius ?? 8, fill, stroke, 1);

  if (label !== null) {
    const padding = style.padding ?? 8;
    const align = style.align ?? 'center';
    const textColor = selected ? style.selectedText ?? C.darkInk : style.text ?? C.text;
    const x = align === 'left' ? r.x + padding : align === 'right' ? r.x + r.w - padding : r.x + r.w / 2;
    const fitted = fitText(label, font, Math.max(4, r.w - padding * 2));
    drawText(fitted, font, x, r.y + r.h / 2, {
      color: textColor,
      align,
      valign: 'middle',
    });
  }
}

export interface DrawButtonOptions {
  kind?: 'default' | 'primary' | 'ghost' | 'info';
  font: EfxFont;
  radius?: number;
  padding?: number;
}

/** Draw and hit-test a standard single-line button. */
export function drawButton(
  ui: Ui,
  id: string,
  r: Rect,
  label: string,
  opts: DrawButtonOptions,
): boolean {
  const hover = ui.hover(r, id);
  const pressed = hover && ui.down;
  const kind = opts.kind ?? 'default';
  const style: PaintStyle =
    kind === 'primary'
      ? {
          fill: withAlpha(C.accent, 0.12),
          hoverFill: withAlpha(C.accent, 0.2),
          stroke: withAlpha(C.accent, 0.38),
          hoverStroke: C.accent,
          text: C.accent,
          radius: opts.radius ?? 8,
          padding: opts.padding ?? 8,
        }
      : kind === 'info'
        ? {
            fill: C.card,
            hoverFill: C.accent2Wash,
            stroke: C.line,
            hoverStroke: withAlpha(C.accent2, 0.45),
            text: C.accent2,
            radius: opts.radius ?? 8,
            padding: opts.padding ?? 8,
          }
        : kind === 'ghost'
          ? {
              fill: C.panelDeep,
              hoverFill: C.cardHover,
              stroke: C.line,
              hoverStroke: C.lineStrong,
              text: C.muted,
              radius: opts.radius ?? 7,
              padding: opts.padding ?? 8,
            }
          : {
              fill: C.card,
              hoverFill: C.cardHover,
              stroke: C.line,
              hoverStroke: C.lineStrong,
              text: C.text,
              radius: opts.radius ?? 8,
              padding: opts.padding ?? 8,
            };
  paintButton(r, label, opts.font, style, hover, pressed);
  return ui.button(r, id);
}

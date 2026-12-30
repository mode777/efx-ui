/** Square button with a primitive icon. */

import { Rect } from '../rect';
import { C } from '../theme';
import { PaintStyle, paintButton } from './button';
import { Ui } from '../context';

export interface IconButtonOptions {
  font: EfxFont;
  style: PaintStyle;
  draw: (r: Rect, color: Color) => void;
  /** Called after the click edge and before the icon is painted. */
  onClick?: () => void;
  color?: Color;
  hoverColor?: Color;
  disabled?: boolean;
}

/** Draw and hit-test an icon button. Returns true on a press. */
export function iconButton(
  ui: Ui,
  id: string,
  r: Rect,
  opts: IconButtonOptions,
): boolean {
  const hover = !opts.disabled && ui.hover(r, id);
  const pressed = hover && ui.down;
  paintButton(r, null, opts.font, opts.style, hover, pressed);
  const clicked = !opts.disabled && ui.button(r, id);
  if (clicked) opts.onClick?.();
  const color = hover ? opts.hoverColor ?? opts.color ?? C.text : opts.color ?? C.text;
  opts.draw(r, color);
  return clicked;
}

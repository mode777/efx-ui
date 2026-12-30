/** Checkbox widget with a label. */

import { rect, Rect } from '../rect';
import { C, withAlpha } from '../theme';
import { drawText, fitText } from '../text/index';
import { roundedRect } from '../draw/shapes';
import { drawCheckIcon } from '../draw/icons';
import { Ui } from '../context';

/** Draw and hit-test a checkbox plus label. Returns true on a click. */
export function drawCheckbox(
  ui: Ui,
  id: string,
  r: Rect,
  checked: boolean,
  label: string,
  font: EfxFont,
): boolean {
  const hover = ui.hover(r, id);
  const box = 16;
  const by = r.y + (r.h - box) / 2;
  roundedRect(
    rect(r.x, by, box, box),
    3,
    checked ? C.accent : withAlpha(C.black, 0.6),
    checked ? C.accent : hover ? C.lineStrong : C.line,
    1,
  );
  if (checked) drawCheckIcon(rect(r.x + 1, by + 1, box - 2, box - 2), C.darkInk);
  drawText(
    fitText(label, font, Math.max(4, r.w - box - 6)),
    font,
    r.x + box + 6,
    r.y + r.h / 2,
    { color: hover ? C.text : checked ? C.text : C.muted, valign: 'middle' },
  );
  return ui.button(r, id);
}

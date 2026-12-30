/** Equal-width tab bar. */

import { rect, Rect } from '../rect';
import { C } from '../theme';
import { paintButton } from './button';
import { drawHLine } from '../draw/shapes';
import { Ui } from '../context';

export interface TabItem {
  id: string;
  label: string;
}

/**
 * Draw and hit-test a tab bar. Returns the active tab ID; clicking a different
 * tab calls onSelect immediately, so the underline updates on the same frame.
 */
export function drawTabs(
  ui: Ui,
  r: Rect,
  items: TabItem[],
  selectedId: string,
  font: EfxFont,
  onSelect?: (id: string) => void,
): string {
  efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: C.panel2 });
  drawHLine(r.x, r.y + r.h - 1, r.w, C.line);
  const width = items.length > 0 ? r.w / items.length : r.w;
  let current = selectedId;
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const tr = rect(r.x + i * width, r.y, width, r.h);
    const hover = ui.hover(tr);
    paintButton(
      tr,
      item.label,
      font,
      {
        fill: current === item.id ? C.accentWash : C.panel2,
        hoverFill: C.cardHover,
        selectedFill: C.accentWash,
        selectedStroke: C.accent,
        stroke: C.panel2,
        text: C.muted,
        selectedText: C.accent,
        radius: 2,
        padding: 6,
      },
      hover,
      false,
      current === item.id,
    );
    if (ui.button(tr, `tab-${item.id}`) && current !== item.id) {
      current = item.id;
      onSelect?.(item.id);
    }
    if (current === item.id) drawHLine(tr.x + 7, r.y + r.h - 2, tr.w - 14, C.accent);
  }
  return current;
}

/** Wrapping chip/filter row. */

import { Rect, rect } from '../rect';
import { C } from '../theme';
import { measureText } from '../text/index';
import { paintButton } from './button';
import { Ui } from '../context';

export interface ChipItem {
  key: string;
  label: string;
}

export interface ChipSpec extends ChipItem {
  r: Rect;
}

/** Lay chips out left-to-right, wrapping inside maxW. */
export function layoutChips(
  items: ChipItem[],
  x: number,
  y: number,
  maxW: number,
  font: EfxFont,
): { items: ChipSpec[]; height: number } {
  const gap = 6;
  const h = 32;
  let cx = x;
  let cy = y;
  const laidOut: ChipSpec[] = [];
  for (const item of items) {
    const width = Math.ceil(measureText(font, item.label).width) + 14;
    if (cx > x && cx + width > x + maxW) {
      cx = x;
      cy += h + gap;
    }
    laidOut.push({ ...item, r: rect(cx, cy, width, h) });
    cx += width + gap;
  }
  return { items: laidOut, height: cy - y + h };
}

/** Draw and hit-test chips. Returns the clicked key, if any. */
export function drawChips(
  ui: Ui,
  chips: ChipSpec[],
  selectedKey: string,
  font: EfxFont,
  onSelect?: (key: string) => void,
): string | null {
  let chosen: string | null = null;
  for (const chip of chips) {
    const selected = chip.key === selectedKey;
    const hover = ui.hover(chip.r);
    paintButton(
      chip.r,
      chip.label,
      font,
      {
        fill: C.card,
        hoverFill: C.cardHover,
        selectedFill: C.accent,
        stroke: C.line,
        hoverStroke: C.lineStrong,
        selectedStroke: C.accent,
        text: C.muted,
        selectedText: C.darkInk,
        radius: 11,
        padding: 6,
      },
      hover,
      false,
      selected,
    );
    if (ui.button(chip.r, `chip-${chip.key}`)) {
      chosen = chip.key;
      onSelect?.(chip.key);
    }
  }
  return chosen;
}

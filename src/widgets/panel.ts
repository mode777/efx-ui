/**
 * Shared library-panel scaffold: background, heading/meta/action, search,
 * chips, optional options row, and the list region.
 */

import { Rect, rect } from '../rect';
import { C } from '../theme';
import { drawText, fitText } from '../text/index';
import { drawVLine } from '../draw/shapes';
import { drawButton, DrawButtonOptions } from './button';
import { ChipItem, drawChips, layoutChips } from './chips';
import { TextInput } from './text-field';
import { Ui } from '../context';

export interface PanelAction {
  id: string;
  label: string;
  font: EfxFont;
  width?: number;
  height?: number;
  kind?: DrawButtonOptions['kind'];
  radius?: number;
  padding?: number;
  onClick: () => void;
}

export interface PanelSearch {
  id: string;
  value: string;
  placeholder: string;
  font: EfxFont;
  maxLength?: number;
  onChange: (value: string) => void;
}

export interface PanelChips {
  items: ChipItem[];
  selected: string;
  font: EfxFont;
  onChange: (key: string) => void;
}

export interface PanelOptions {
  height: number;
  gapBefore?: number;
  gapAfter?: number;
  draw: (r: Rect) => void;
}

export interface PanelConfig {
  title: string;
  meta: string;
  titleFont: EfxFont;
  metaFont: EfxFont;
  search: PanelSearch;
  chips: PanelChips;
  action?: PanelAction;
  options?: PanelOptions;
  textInput: TextInput;
  pad?: number;
}

export interface PanelResult {
  listRect: Rect;
  searchFocused: boolean;
  chipsHeight: number;
}

export function drawPanel(ui: Ui, panel: Rect, cfg: PanelConfig): PanelResult {
  efx.graphics.drawRect(panel.x, panel.y, panel.w, panel.h, { color: C.panel });
  drawVLine(panel.x + panel.w - 1, panel.y, panel.h, C.line);

  const pad = cfg.pad ?? 10;
  const titleY = panel.y + 10;
  const chipsTop = panel.y + 116;
  const chips = layoutChips(
    cfg.chips.items,
    panel.x + pad,
    chipsTop,
    panel.w - pad * 2,
    cfg.chips.font,
  );

  drawText(cfg.title, cfg.titleFont, panel.x + pad, titleY, { color: C.text });
  drawText(
    fitText(cfg.meta, cfg.metaFont, Math.max(0, panel.w - pad * 2 - (cfg.action ? 60 : 0))),
    cfg.metaFont,
    panel.x + pad,
    titleY + 27,
    { color: C.muted },
  );

  if (cfg.action) {
    const actionW = cfg.action.width ?? 50;
    const actionH = cfg.action.height ?? 30;
    const actionRect = rect(panel.x + panel.w - pad - actionW, titleY, actionW, actionH);
    const clicked = drawButton(ui, cfg.action.id, actionRect, cfg.action.label, {
      kind: cfg.action.kind ?? 'ghost',
      font: cfg.action.font,
      radius: cfg.action.radius ?? 6,
      padding: cfg.action.padding ?? 2,
    });
    if (clicked) cfg.action.onClick();
  }

  const searchRect = rect(panel.x + pad, panel.y + 64, panel.w - pad * 2, 44);
  const searchFocused = cfg.textInput.draw(ui, cfg.search.id, searchRect, cfg.search.value, {
    placeholder: cfg.search.placeholder,
    font: cfg.search.font,
    maxLength: cfg.search.maxLength,
    onChange: cfg.search.onChange,
  });

  drawChips(ui, chips.items, cfg.chips.selected, cfg.chips.font, cfg.chips.onChange);

  let listTop: number;
  if (cfg.options) {
    const optionsY = chipsTop + chips.height + (cfg.options.gapBefore ?? 0);
    cfg.options.draw(rect(panel.x + pad, optionsY, panel.w - pad * 2, cfg.options.height));
    listTop = optionsY + cfg.options.height + (cfg.options.gapAfter ?? 7);
  } else {
    listTop = chipsTop + chips.height + 8;
  }

  return {
    listRect: rect(
      panel.x,
      listTop,
      panel.w,
      Math.max(0, panel.y + panel.h - listTop),
    ),
    searchFocused,
    chipsHeight: chips.height,
  };
}

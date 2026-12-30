/**
 * Scroll container that owns an ID-keyed offset, wheel handling, clipping,
 * and the scrollbar. The app still owns the rows and their item height.
 */

import { clamp, contains, Rect, rect } from '../rect';
import { Ui } from '../context';
import { drawScrollbar } from '../draw/shapes';

export interface ScrollViewOptions {
  contentHeight: number;
  wheelStep?: number;
}

export class ScrollViewFrame {
  constructor(
    private readonly ui: Ui,
    readonly id: string,
    readonly rect: Rect,
    readonly offset: number,
    readonly contentHeight: number,
  ) {}

  get maxScroll(): number {
    return Math.max(0, this.contentHeight - this.rect.h);
  }

  /** Clip-aware hover: the pointer must be inside the viewport. */
  hover(r: Rect): boolean {
    return contains(this.rect, this.ui.mx, this.ui.my) && this.ui.hover(r);
  }

  /** Clip-aware press handling for rows and cards. */
  button(r: Rect, id?: string): boolean {
    return contains(this.rect, this.ui.mx, this.ui.my) && this.ui.button(r, id);
  }

  /** Fixed-height virtualization range, with one row of overscan per side. */
  visibleRange(itemHeight: number, count: number): { start: number; end: number } {
    if (itemHeight <= 0 || count <= 0) return { start: 0, end: 0 };
    const start = Math.max(0, Math.floor(this.offset / itemHeight) - 1);
    const end = Math.min(count, Math.ceil((this.offset + this.rect.h) / itemHeight) + 1);
    return { start, end };
  }

  rowTop(index: number, itemHeight: number): number {
    return this.rect.y + index * itemHeight - this.offset;
  }

  /** Restore the previous clip and draw the scrollbar. */
  end(): void {
    this.ui.popClip();
    drawScrollbar(
      rect(this.rect.x + this.rect.w - 7, this.rect.y + 4, 4, this.rect.h - 8),
      this.offset,
      this.contentHeight,
      this.rect.h,
    );
  }
}

export class ScrollView {
  private offsets = new Map<string, number>();

  begin(ui: Ui, id: string, r: Rect, opts: ScrollViewOptions): ScrollViewFrame {
    const max = Math.max(0, opts.contentHeight - r.h);
    let offset = clamp(this.offsets.get(id) ?? 0, 0, max);
    if (ui.canInteract && ui.wheelY !== 0 && contains(r, ui.mx, ui.my) && max > 0) {
      offset = clamp(offset - ui.wheelY * (opts.wheelStep ?? 52), 0, max);
      ui.wheelY = 0;
    }
    this.offsets.set(id, offset);
    ui.pushClip(r);
    return new ScrollViewFrame(ui, id, r, offset, opts.contentHeight);
  }

  reset(id: string): void {
    this.offsets.set(id, 0);
  }

  scrollTo(id: string, offset: number): void {
    this.offsets.set(id, Math.max(0, offset));
  }

  resetAll(): void {
    this.offsets.clear();
  }
}

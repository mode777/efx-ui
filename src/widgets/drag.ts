/** Pointer-captured drag surface for orbit, scrub, and custom handles. */

import { contains, Rect } from '../rect';
import { Ui } from '../context';

export interface DragOptions {
  /** Only start when no widget has consumed the press. */
  requireNoHit?: boolean;
  /** Suppress starting this frame without ending an active drag. */
  blockStart?: boolean;
  disabled?: boolean;
}

export interface DragState {
  active: boolean;
  started: boolean;
  ended: boolean;
  dx: number;
  dy: number;
  x: number;
  y: number;
}

export class Drag {
  private active = false;
  private lastX = 0;
  private lastY = 0;

  update(ui: Ui, id: string, r: Rect, opts: DragOptions = {}): DragState {
    let started = false;
    let ended = false;
    let dx = 0;
    let dy = 0;

    if (this.active && !ui.canInteract) {
      this.active = false;
      ended = true;
      ui.endCapture();
    }

    if (!this.active) {
      const canStart = !opts.disabled
        && !opts.blockStart
        && ui.canInteract
        && ui.pressed
        && contains(r, ui.mx, ui.my)
        && (!opts.requireNoHit || !ui.hitAny);
      if (canStart) {
        this.active = true;
        started = true;
        this.lastX = ui.mx;
        this.lastY = ui.my;
        ui.beginCapture(id);
      }
    }

    if (this.active) {
      if (ui.down) {
        dx = ui.mx - this.lastX;
        dy = ui.my - this.lastY;
        this.lastX = ui.mx;
        this.lastY = ui.my;
      } else {
        this.active = false;
        ended = true;
        ui.endCapture();
      }
    }

    return { active: this.active, started, ended, dx, dy, x: ui.mx, y: ui.my };
  }
}

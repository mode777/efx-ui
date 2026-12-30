/**
 * Per-frame UI context: input snapshot, hit testing, focus, pointer capture,
 * layers, and the clip stack.
 *
 * Widgets still draw and hit-test immediately. The context only retains the
 * interaction state that must survive between frames (focus and active IDs).
 */

import { contains, intersect, Rect } from './rect';
import { InputSnapshot, snapshotInput } from './input';

export interface LayerOptions {
  /** Mark this layer as an input blocker for lower layers. */
  blocking?: boolean;
  /** Allow widgets in this layer to receive input while lower input is off. */
  interactive?: boolean;
  /** Region that blocks lower layers; registered for the next frame. */
  blockRect?: Rect;
}

interface LayerState {
  id: string;
  blocking: boolean;
  interactive: boolean;
}

interface BlockingRegion {
  layerId: string;
  r: Rect;
}

/**
 * Per-frame input state. Buttons return true on the press edge; drag surfaces
 * (timeline, camera orbit) query `down` directly.
 */
export class Ui {
  mx = 0;
  my = 0;
  pressed = false;
  released = false;
  down = false;
  wheelY = 0;
  time = 0;
  focusId: string | null = null;
  hitAny = false;
  enabled = true;

  /** Widget under the pointer this frame, when its ID is supplied. */
  hotId: string | null = null;
  /** Widget holding the pointer or keyboard activation. */
  activeId: string | null = null;
  /** Widget receiving drag moves outside its own rectangle. */
  captureId: string | null = null;
  /** True while a text field owns the keyboard. */
  keyboardCaptured = false;

  private layers: LayerState[] = [];
  private blockingRegions: BlockingRegion[] = [];
  private nextBlockingRegions: BlockingRegion[] = [];
  private clipStack: Array<Rect | null> = [];
  private baseInputEnabled = true;

  beginFrame(snapshot: InputSnapshot = snapshotInput()): void {
    this.mx = snapshot.mx;
    this.my = snapshot.my;
    this.pressed = snapshot.pressed;
    this.released = snapshot.released;
    this.down = snapshot.down;
    this.wheelY = snapshot.wheelY;
    this.time = snapshot.time;
    this.hitAny = false;
    this.hotId = null;
    this.layers.length = 0;
    this.blockingRegions = this.nextBlockingRegions;
    this.nextBlockingRegions = [];
    this.clipStack.length = 0;
    this.baseInputEnabled = true;
    this.keyboardCaptured = this.focusId !== null;
  }

  endFrame(): void {
    if (this.pressed && !this.hitAny) this.focusId = null;
    if (this.released) {
      this.activeId = null;
      this.captureId = null;
    }
    this.keyboardCaptured = this.focusId !== null;
  }

  hover(r: Rect, id?: string): boolean {
    if (!this.inputAllowed() || this.pointerBlocked()) return false;
    const hit = contains(r, this.mx, this.my);
    if (hit && id !== undefined) this.hotId = id;
    return hit;
  }

  /** Register a press on any interactive region. */
  press(r: Rect, id?: string): boolean {
    if (!this.inputAllowed() || !this.pressed || this.pointerBlocked()) return false;
    if (!contains(r, this.mx, this.my)) return false;
    this.hitAny = true;
    if (id !== undefined) this.activeId = id;
    return true;
  }

  /** Standard button behavior: true on the press edge inside the rect. */
  button(r: Rect, id?: string): boolean {
    if (!this.press(r, id)) return false;
    this.focus(null);
    return true;
  }

  focused(id: string): boolean {
    return this.focusId === id;
  }

  focus(id: string | null): void {
    this.focusId = id;
    this.keyboardCaptured = id !== null;
  }

  /**
   * Turn input for the base (non-overlay) UI on or off. Turn it off before
   * drawing lower layers, then open an interactive layer for an overlay.
   */
  setBaseInputEnabled(enabled: boolean): void {
    this.baseInputEnabled = enabled;
  }

  /**
   * Begin an input layer. A blocking layer registers its region for the next
   * frame, so lower-layer widgets are suppressed once the overlay has drawn
   * once. An interactive layer keeps its own widgets live while base input is
   * disabled.
   */
  beginLayer(id: string, opts: LayerOptions = {}): void {
    this.layers.push({
      id,
      blocking: opts.blocking ?? false,
      interactive: opts.interactive ?? false,
    });
    if (opts.blocking && opts.blockRect) {
      this.nextBlockingRegions.push({ layerId: id, r: { ...opts.blockRect } });
    }
  }

  endLayer(): void {
    this.layers.pop();
  }

  /** Intersect a new clip with the current one and apply it to EFX. */
  pushClip(r: Rect | null): void {
    this.clipStack.push(r);
    this.applyClip();
  }

  /** Restore the previous clip rectangle. */
  popClip(): void {
    this.clipStack.pop();
    this.applyClip();
  }

  beginCapture(id: string): void {
    this.captureId = id;
    this.activeId = id;
  }

  endCapture(): void {
    this.captureId = null;
    this.activeId = null;
  }

  isCaptured(id: string): boolean {
    return this.captureId === id;
  }

  /** True when the current layer may receive input. */
  get canInteract(): boolean {
    return this.inputAllowed();
  }

  /** True when input is currently suppressed for this layer. */
  get inputBlocked(): boolean {
    return this.pointerBlocked()
      || (!this.baseInputEnabled && !this.currentLayerInteractive());
  }

  private currentLayer(): LayerState | null {
    return this.layers.length > 0 ? this.layers[this.layers.length - 1] : null;
  }

  private currentLayerId(): string | null {
    return this.currentLayer()?.id ?? null;
  }

  private currentLayerInteractive(): boolean {
    return this.currentLayer()?.interactive ?? false;
  }

  private inputAllowed(): boolean {
    return this.enabled && (this.baseInputEnabled || this.currentLayerInteractive());
  }

  private pointerBlocked(): boolean {
    const top = this.currentLayerId();
    for (const region of this.blockingRegions) {
      if (region.layerId !== top && contains(region.r, this.mx, this.my)) return true;
    }
    return false;
  }

  private applyClip(): void {
    let result: Rect | null = null;
    for (const clip of this.clipStack) {
      if (!clip) continue;
      result = result ? intersect(result, clip) : { ...clip };
    }
    efx.graphics.setClipRect(result);
  }
}

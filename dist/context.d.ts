/**
 * Per-frame UI context: input snapshot, hit testing, focus, pointer capture,
 * layers, and the clip stack.
 *
 * Widgets still draw and hit-test immediately. The context only retains the
 * interaction state that must survive between frames (focus and active IDs).
 */
import { Rect } from './rect';
import { InputSnapshot } from './input';
export interface LayerOptions {
    /** Mark this layer as an input blocker for lower layers. */
    blocking?: boolean;
    /** Allow widgets in this layer to receive input while lower input is off. */
    interactive?: boolean;
    /** Region that blocks lower layers; registered for the next frame. */
    blockRect?: Rect;
}
/**
 * Per-frame input state. Buttons return true on the press edge; drag surfaces
 * (timeline, camera orbit) query `down` directly.
 */
export declare class Ui {
    mx: number;
    my: number;
    pressed: boolean;
    released: boolean;
    down: boolean;
    wheelY: number;
    time: number;
    focusId: string | null;
    hitAny: boolean;
    enabled: boolean;
    /** Widget under the pointer this frame, when its ID is supplied. */
    hotId: string | null;
    /** Widget holding the pointer or keyboard activation. */
    activeId: string | null;
    /** Widget receiving drag moves outside its own rectangle. */
    captureId: string | null;
    /** True while a text field owns the keyboard. */
    keyboardCaptured: boolean;
    private layers;
    private blockingRegions;
    private nextBlockingRegions;
    private clipStack;
    private baseInputEnabled;
    beginFrame(snapshot?: InputSnapshot): void;
    endFrame(): void;
    hover(r: Rect, id?: string): boolean;
    /** Register a press on any interactive region. */
    press(r: Rect, id?: string): boolean;
    /** Standard button behavior: true on the press edge inside the rect. */
    button(r: Rect, id?: string): boolean;
    focused(id: string): boolean;
    focus(id: string | null): void;
    /**
     * Turn input for the base (non-overlay) UI on or off. Turn it off before
     * drawing lower layers, then open an interactive layer for an overlay.
     */
    setBaseInputEnabled(enabled: boolean): void;
    /**
     * Begin an input layer. A blocking layer registers its region for the next
     * frame, so lower-layer widgets are suppressed once the overlay has drawn
     * once. An interactive layer keeps its own widgets live while base input is
     * disabled.
     */
    beginLayer(id: string, opts?: LayerOptions): void;
    endLayer(): void;
    /** Intersect a new clip with the current one and apply it to EFX. */
    pushClip(r: Rect | null): void;
    /** Restore the previous clip rectangle. */
    popClip(): void;
    beginCapture(id: string): void;
    endCapture(): void;
    isCaptured(id: string): boolean;
    /** True when the current layer may receive input. */
    get canInteract(): boolean;
    /** True when input is currently suppressed for this layer. */
    get inputBlocked(): boolean;
    private currentLayer;
    private currentLayerId;
    private currentLayerInteractive;
    private inputAllowed;
    private pointerBlocked;
    private applyClip;
}

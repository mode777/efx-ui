/** Primitive shape and decoration painters for the UI kit. */
import { Rect } from '../rect';
/** Draw a rounded rectangle via a polygon, since EFX has no rounded-rect verb. */
export declare function roundedRect(r: Rect, radius: number, fill?: Color | null, stroke?: Color | null, lineWidth?: number): void;
export declare function drawHLine(x: number, y: number, w: number, color: Color): void;
export declare function drawVLine(x: number, y: number, h: number, color: Color): void;
export declare function drawBadge(r: Rect, label: string, font: EfxFont, textColor: Color, fill: Color): void;
export declare function drawScrollbar(track: Rect, scroll: number, content: number, viewport: number): void;
export declare function arcPoints(cx: number, cy: number, radius: number, start: number, end: number, segments: number): Vec2[];
export declare function drawSpinner(cx: number, cy: number, radius: number, phase: number, color: Color): void;

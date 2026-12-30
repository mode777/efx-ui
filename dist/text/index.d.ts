/**
 * Text services: DPI-aware font baking, measurement, drawing, and fitting.
 *
 * Layout coordinates stay in logical pixels. Glyph atlases are baked at the
 * display's device-pixel density and text is drawn at 1/dpiScale, so retina
 * surfaces get crisp glyphs without changing layout.
 */
export interface Fonts {
    tiny: EfxFont;
    small: EfxFont;
    body: EfxFont;
    medium: EfxFont;
    title: EfxFont;
    big: EfxFont;
}
export interface FontOptions {
    /** Regular font path relative to the EFX resource root. */
    regular?: string;
    /** Semibold font path relative to the EFX resource root. */
    semibold?: string;
}
/**
 * Bake glyph atlases at device-pixel density and draw at 1/dpi scale. The
 * frame stays in logical pixels (so layout is unchanged), but on a retina
 * surface every glyph is sampled at its native atlas resolution instead of
 * being upscaled.
 */
export declare function loadFonts(opts?: FontOptions): Fonts;
export declare function uiTextScaleValue(): number;
/** Convert a logical line-height into the pre-scale value EFX expects. */
export declare function lineHeightFor(logical: number): number;
export declare function measureText(font: EfxFont, value: string): TextBounds;
export declare function drawText(value: string, font: EfxFont, x: number, y: number, opts?: TextOptions): TextBounds;
/** Truncate text to fit a width, appending `...` when necessary. */
export declare function fitText(value: string, font: EfxFont, maxWidth: number): string;
/** Keep the tail of a string visible (used by focused search fields). */
export declare function fitTail(value: string, font: EfxFont, maxWidth: number): string;
export declare function drawLabel(value: string, font: EfxFont, x: number, y: number, color: Color, align?: 'left' | 'center' | 'right'): TextBounds;
export { fitTailWith, fitTextWith } from './fit';
export type { MeasureWidth } from './fit';

/**
 * Text services: DPI-aware font baking, measurement, drawing, and fitting.
 *
 * Layout coordinates stay in logical pixels. Glyph atlases are baked at the
 * display's device-pixel density and text is drawn at 1/dpiScale, so retina
 * surfaces get crisp glyphs without changing layout.
 */

import { fitTailWith, fitTextWith } from './fit';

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

// Keep the parsed FontData alive for the lifetime of the process. The baked
// atlases are created later (after the first 3D upload; see App.render).
let regularFontData: EfxFontData | null = null;
let boldFontData: EfxFontData | null = null;
let regularFontPath = '';
let semiboldFontPath = '';
let uiDpiScale = 1;
let uiTextScale = 1;

/**
 * Bake glyph atlases at device-pixel density and draw at 1/dpi scale. The
 * frame stays in logical pixels (so layout is unchanged), but on a retina
 * surface every glyph is sampled at its native atlas resolution instead of
 * being upscaled.
 */
export function loadFonts(opts: FontOptions = {}): Fonts {
  const regularPath = opts.regular ?? 'fonts/ChakraPetch-Regular.ttf';
  const semiboldPath = opts.semibold ?? 'fonts/ChakraPetch-SemiBold.ttf';
  if (!regularFontData || regularFontPath !== regularPath) {
    regularFontData = efx.graphics.loadFontData(regularPath);
    regularFontPath = regularPath;
  }
  if (!boldFontData || semiboldFontPath !== semiboldPath) {
    boldFontData = efx.graphics.loadFontData(semiboldPath);
    semiboldFontPath = semiboldPath;
  }
  uiDpiScale = efx.window.dpiScale > 0 ? efx.window.dpiScale : 1;
  uiTextScale = 1 / uiDpiScale;
  const bake = (data: EfxFontData, logicalSize: number): EfxFont =>
    efx.graphics.createFont(
      data,
      Math.max(1, Math.round(logicalSize * uiDpiScale)),
    );

  const regular = bake(regularFontData, 20);
  const bold = bake(boldFontData, 24);
  return {
    tiny: regular,
    small: regular,
    body: regular,
    medium: bold,
    title: bold,
    big: bold,
  };
}

export function uiTextScaleValue(): number {
  return uiTextScale;
}

/** Convert a logical line-height into the pre-scale value EFX expects. */
export function lineHeightFor(logical: number): number {
  return logical / uiTextScale;
}

export function measureText(font: EfxFont, value: string): TextBounds {
  return font.measure(value, { scale: uiTextScale });
}

export function drawText(
  value: string,
  font: EfxFont,
  x: number,
  y: number,
  opts: TextOptions = {},
): TextBounds {
  return efx.graphics.drawText(value, font, x, y, {
    ...opts,
    scale: (opts.scale ?? 1) * uiTextScale,
  });
}

const fitCache = new Map<string, string>();

/** Truncate text to fit a width, appending `...` when necessary. */
export function fitText(value: string, font: EfxFont, maxWidth: number): string {
  if (maxWidth <= 0 || value.length === 0) return '';
  if (measureText(font, value).width <= maxWidth) return value;

  const key = `${font.size}|${Math.floor(maxWidth)}|${value}`;
  const cached = fitCache.get(key);
  if (cached !== undefined) return cached;

  const result = fitTextWith(
    value,
    maxWidth,
    (candidate) => measureText(font, candidate).width,
  );
  if (fitCache.size > 6000) fitCache.clear();
  fitCache.set(key, result);
  return result;
}

/** Keep the tail of a string visible (used by focused search fields). */
export function fitTail(value: string, font: EfxFont, maxWidth: number): string {
  return fitTailWith(
    value,
    maxWidth,
    (candidate) => measureText(font, candidate).width,
  );
}

export function drawLabel(
  value: string,
  font: EfxFont,
  x: number,
  y: number,
  color: Color,
  align: 'left' | 'center' | 'right' = 'left',
): TextBounds {
  return drawText(value, font, x, y, { color, align });
}

export { fitTailWith, fitTextWith } from './fit';
export type { MeasureWidth } from './fit';

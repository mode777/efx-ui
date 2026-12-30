/** Continuous horizontal slider with pointer capture. */

import { Rect, clamp, rect } from '../rect';
import { C, withAlpha } from '../theme';
import { roundedRect } from '../draw/shapes';
import { Ui } from '../context';

export interface SliderOptions {
  /** Extra vertical hit area above and below the track. */
  hitPadding?: number;
  knobRadius?: number;
  trackColor?: Color;
  fillColor?: Color;
  knobColor?: Color;
  disabled?: boolean;
}

export interface SliderResult {
  /** Normalized value in 0..1 after this frame's input. */
  value: number;
  changed: boolean;
  dragging: boolean;
}

export function slider(
  ui: Ui,
  id: string,
  track: Rect,
  value: number,
  opts: SliderOptions = {},
): SliderResult {
  const current = clamp(value, 0, 1);
  const trackColor = opts.trackColor ?? withAlpha(C.white, 0.08);
  const fillColor = opts.fillColor ?? C.accent;
  const knobColor = opts.knobColor ?? C.accent;
  const knobRadius = opts.knobRadius ?? 5;

  roundedRect(track, 2, trackColor, null);
  if (current > 0) {
    roundedRect(rect(track.x, track.y, track.w * current, track.h), 2, fillColor, null);
  }
  efx.graphics.drawCircle(
    track.x + track.w * current,
    track.y + track.h / 2,
    knobRadius,
    { color: knobColor, segments: 20 },
  );

  const padding = opts.hitPadding ?? 8;
  const hit = rect(track.x, track.y - padding, track.w, track.h + padding * 2);
  const valueFromX = (mx: number): number =>
    clamp((mx - track.x) / Math.max(1, track.w), 0, 1);

  let next = current;
  let changed = false;
  let dragging = false;

  if (!opts.disabled && ui.canInteract) {
    if (ui.press(hit, id)) {
      ui.beginCapture(id);
      next = valueFromX(ui.mx);
      changed = next !== current;
      dragging = true;
    } else if (ui.isCaptured(id)) {
      if (ui.down) {
        next = valueFromX(ui.mx);
        changed = next !== current;
        dragging = true;
      } else {
        ui.endCapture();
      }
    }
  }

  return { value: next, changed, dragging };
}

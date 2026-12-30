/** Primitive shape and decoration painters for the UI kit. */

import { clamp, Rect } from '../rect';
import { C, withAlpha } from '../theme';
import { drawText } from '../text/index';

/** Draw a rounded rectangle via a polygon, since EFX has no rounded-rect verb. */
export function roundedRect(
  r: Rect,
  radius: number,
  fill?: Color | null,
  stroke?: Color | null,
  lineWidth = 1,
): void {
  const rad = Math.max(0, Math.min(radius, r.w / 2, r.h / 2));
  if (rad < 0.5) {
    if (fill) efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: fill });
    if (stroke) efx.graphics.drawRect(r.x, r.y, r.w, r.h, { color: stroke, mode: 'line', lineWidth });
    return;
  }
  const points = roundedPoints(r, rad, 5);
  if (fill) efx.graphics.drawPolygon(points, { color: fill });
  if (stroke) {
    efx.graphics.drawPolygon(points, {
      color: stroke,
      mode: 'line',
      lineWidth,
      join: 'bevel',
    });
  }
}

function roundedPoints(r: Rect, radius: number, segments: number): Vec2[] {
  const points: Vec2[] = [];
  const corners: Array<[number, number, number, number]> = [
    [r.x + r.w - radius, r.y + radius, -Math.PI / 2, 0],
    [r.x + r.w - radius, r.y + r.h - radius, 0, Math.PI / 2],
    [r.x + radius, r.y + r.h - radius, Math.PI / 2, Math.PI],
    [r.x + radius, r.y + radius, Math.PI, (Math.PI * 3) / 2],
  ];
  for (const corner of corners) {
    const [cx, cy, start, end] = corner;
    for (let i = 0; i <= segments; i += 1) {
      const angle = start + ((end - start) * i) / segments;
      points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
    }
  }
  return points;
}

export function drawHLine(x: number, y: number, w: number, color: Color): void {
  efx.graphics.drawRect(x, y, w, 1, { color });
}

export function drawVLine(x: number, y: number, h: number, color: Color): void {
  efx.graphics.drawRect(x, y, 1, h, { color });
}

export function drawBadge(
  r: Rect,
  label: string,
  font: EfxFont,
  textColor: Color,
  fill: Color,
): void {
  roundedRect(r, 4, fill, null);
  drawText(label, font, r.x + r.w / 2, r.y + r.h / 2, {
    color: textColor,
    align: 'center',
    valign: 'middle',
  });
}

export function drawScrollbar(track: Rect, scroll: number, content: number, viewport: number): void {
  if (content <= viewport + 1 || track.h <= 4) return;
  roundedRect(track, 2, withAlpha(C.white, 0.06), null);
  const ratio = clamp(viewport / content, 0.04, 1);
  const thumbH = Math.max(20, track.h * ratio);
  const maxScroll = Math.max(1, content - viewport);
  const thumbY = track.y + (track.h - thumbH) * clamp(scroll / maxScroll, 0, 1);
  roundedRect(rectAt(track.x, thumbY, track.w, thumbH), 2, withAlpha(C.lineStrong, 0.6), null);
}

function rectAt(x: number, y: number, w: number, h: number): Rect {
  return { x, y, w, h };
}

export function arcPoints(
  cx: number,
  cy: number,
  radius: number,
  start: number,
  end: number,
  segments: number,
): Vec2[] {
  const points: Vec2[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const angle = start + ((end - start) * i) / segments;
    points.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
  }
  return points;
}

export function drawSpinner(cx: number, cy: number, radius: number, phase: number, color: Color): void {
  const start = phase % (Math.PI * 2);
  efx.graphics.drawLine(arcPoints(cx, cy, radius, start, start + Math.PI * 1.45, 18), {
    color,
    lineWidth: 2,
    cap: 'square',
  });
}

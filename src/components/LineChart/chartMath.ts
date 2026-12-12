export type Point = readonly [x: number, y: number];

/**
 * Smooth path through the points using monotone cubic interpolation (Fritsch–Carlson).
 * Unlike a plain spline it never overshoots, so a peak in the line is a peak in the data.
 */
export function monotonePath(points: readonly Point[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0][0]},${points[0][1]}`;
  const n = points.length;
  const dx = (i: number) => points[i + 1][0] - points[i][0];
  const slopes = Array.from({ length: n - 1 }, (_, i) => (points[i + 1][1] - points[i][1]) / dx(i));
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    return slopes[i - 1] * slopes[i] <= 0 ? 0 : (slopes[i - 1] + slopes[i]) / 2;
  });
  for (let i = 0; i < n - 1; i += 1) {
    if (slopes[i] === 0) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
      continue;
    }
    const a = tangents[i] / slopes[i];
    const b = tangents[i + 1] / slopes[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      tangents[i] = t * a * slopes[i];
      tangents[i + 1] = t * b * slopes[i];
    }
  }
  const f = (value: number) => Math.round(value * 10) / 10;
  let d = `M${f(points[0][0])},${f(points[0][1])}`;
  for (let i = 0; i < n - 1; i += 1) {
    const h = dx(i) / 3;
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    d += ` C${f(x0 + h)},${f(y0 + tangents[i] * h)} ${f(x1 - h)},${f(y1 - tangents[i + 1] * h)} ${f(x1)},${f(y1)}`;
  }
  return d;
}

/** A round axis maximum and step, about `tickCount` steps tall, that fits `max`. */
export function niceScale(max: number, tickCount = 4): { max: number; step: number } {
  if (max <= 0) return { max: tickCount, step: 1 };
  const rough = max / tickCount;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const residual = rough / magnitude;
  const factor = residual <= 1 ? 1 : residual <= 2 ? 2 : residual <= 2.5 ? 2.5 : residual <= 5 ? 5 : 10;
  const step = factor * magnitude;
  return { max: Math.ceil(max / step) * step, step };
}

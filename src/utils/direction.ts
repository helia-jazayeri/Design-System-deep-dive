/** True while the page is laid out right to left (`<html dir="rtl">`, set by the language provider). */
export function isRtl(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
}

/**
 * Turns an arrow key into a step along the reading direction: +1 is "next", -1 is "previous", 0 is not a horizontal arrow.
 * ArrowRight is next in English and previous in Persian, because the items are laid out right to left.
 */
export function horizontalStep(key: string): -1 | 0 | 1 {
  if (key !== 'ArrowRight' && key !== 'ArrowLeft') return 0;
  const toRight = key === 'ArrowRight';
  return toRight !== isRtl() ? 1 : -1;
}

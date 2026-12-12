/**
 * Returns the page numbers to show as buttons: at most `maxVisible` consecutive pages
 * that always contain `page`.
 */
export function getPageWindow(page: number, pageCount: number, maxVisible: number): number[] {
  const visible = Math.max(1, Math.min(maxVisible, pageCount));
  let start = page - Math.floor((visible - 1) / 2);
  start = Math.max(1, Math.min(start, pageCount - visible + 1));
  return Array.from({ length: visible }, (_, index) => start + index);
}

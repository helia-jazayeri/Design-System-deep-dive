/** Digits typed on a Persian or Arabic keyboard become Latin digits; Persian separators become `.` and `,`. */
export const toLatinDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[٫]/g, '.')
    .replace(/[٬،]/g, ',');

/** Parses "1,250.5" or "42" to a number, or NaN when it is not an amount (at most two decimals). */
export function parseAmount(text: string): number {
  const cleaned = toLatinDigits(text).replace(/[,\s$]/g, '');
  return /^\d*\.?\d{0,2}$/.test(cleaned) && cleaned !== '' && cleaned !== '.' ? Number(cleaned) : Number.NaN;
}

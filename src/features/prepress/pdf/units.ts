export const PT_PER_MM = 72 / 25.4;

export const mmToPt = (mm: number): number => mm * PT_PER_MM;
export const ptToMm = (pt: number): number => Math.round((pt / PT_PER_MM) * 1000) / 1000;
export const round3 = (n: number): number => Math.round(n * 1000) / 1000;

/** Convert a #RRGGBB string to normalised [r, g, b] components for pdf-lib. */
export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return [0, 0, 0];
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ];
}

/** Truncate text so it fits within maxWidth using the given embedded font. */
export function truncateToWidth(
  measure: (text: string) => number,
  text: string,
  maxWidth: number,
): string {
  if (maxWidth <= 0) return '';
  if (measure(text) <= maxWidth) return text;

  const ellipsis = '…';
  const ellipsisWidth = measure(ellipsis);
  if (ellipsisWidth > maxWidth) return '';

  let acc = '';
  for (const char of text) {
    if (measure(acc + char) + ellipsisWidth > maxWidth) break;
    acc += char;
  }
  return acc ? acc + ellipsis : ellipsis;
}

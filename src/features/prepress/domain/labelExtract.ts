/** Target sheet size and layout math for label extraction. */

export const LABEL_SHEET = {
  widthMm: 148.5,
  heightMm: 105,
};

export const DEFAULT_LABEL_MARGIN_MM = 5;
export const DEFAULT_LABEL_PAD_MM = 1;

export interface TrimMm {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export const ZERO_TRIM: TrimMm = {top: 0, right: 0, bottom: 0, left: 0};

export interface LabelLayoutOptions {
  /** Output sheet size in mm (default 148.5 x 105). */
  widthMm: number;
  heightMm: number;
  /** Minimum white margin kept around the scaled content on the sheet. */
  marginMm: number;
  /** Extra padding added around the auto-detected content box (mm). */
  padMm: number;
  /** Manual trim applied to the detected box (mm). */
  trim: TrimMm;
}

export interface LabelPlacement {
  /** Source crop in top-down PDF points: [x0, y0, x1, y1]. */
  cropPt: [number, number, number, number];
  /** Content size in mm before scaling. */
  contentWidthMm: number;
  contentHeightMm: number;
  /** Proportional scale applied to fit the sheet with white margins. */
  scale: number;
  /** Placed size on the sheet, in mm. */
  placedWidthMm: number;
  placedHeightMm: number;
  /** Placement offset on the sheet, in mm (left-bottom origin). */
  xMm: number;
  yMm: number;
  /** Actual white margin on each side, in mm. */
  marginLeftMm: number;
  marginRightMm: number;
  marginTopMm: number;
  marginBottomMm: number;
}

const PT_PER_MM = 72 / 25.4;

export function mmToPt(mm: number): number {
  return mm * PT_PER_MM;
}

export function ptToMm(pt: number): number {
  return pt / PT_PER_MM;
}

/**
 * Fit content proportionally (contain) inside the sheet while keeping at least
 * `marginMm` of white margin on all sides. Never stretches or clips content.
 */
export function fitContentToSheet(
  contentWidthMm: number,
  contentHeightMm: number,
  marginMm = DEFAULT_LABEL_MARGIN_MM,
  sheetWidthMm = LABEL_SHEET.widthMm,
  sheetHeightMm = LABEL_SHEET.heightMm,
): Pick<
  LabelPlacement,
  | 'scale'
  | 'placedWidthMm'
  | 'placedHeightMm'
  | 'xMm'
  | 'yMm'
  | 'marginLeftMm'
  | 'marginRightMm'
  | 'marginTopMm'
  | 'marginBottomMm'
> {
  const safeWidth = Math.max(10, sheetWidthMm - 2 * marginMm);
  const safeHeight = Math.max(10, sheetHeightMm - 2 * marginMm);
  const scale = Math.min(safeWidth / contentWidthMm, safeHeight / contentHeightMm);
  const placedWidthMm = contentWidthMm * scale;
  const placedHeightMm = contentHeightMm * scale;
  const xMm = (sheetWidthMm - placedWidthMm) / 2;
  const yMm = (sheetHeightMm - placedHeightMm) / 2;
  return {
    scale,
    placedWidthMm,
    placedHeightMm,
    xMm,
    yMm,
    marginLeftMm: xMm,
    marginRightMm: sheetWidthMm - xMm - placedWidthMm,
    marginTopMm: sheetHeightMm - yMm - placedHeightMm,
    marginBottomMm: yMm,
  };
}

/**
 * Extract the print quantity from order text such as "数量12000KGS，做480 张".
 * pdf.js often splits digits across text items, so whitespace, full-width digits
 * and thousands separators inside numbers are tolerated. When a page carries
 * several "做 N 张" phrases, the last one (the item-specific line) wins.
 */
export function parsePrintQuantity(text: string): number | null {
  const normalized = text.replace(/[０-９]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xff10 + 0x30),
  );
  const pattern = /做\s*([0-9][0-9,\s]*?)\s*张/g;
  let last: number | null = null;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(normalized)) !== null) {
    const digits = match[1].replace(/[\s,]+/g, '');
    const value = Number.parseInt(digits, 10);
    if (Number.isFinite(value) && value > 0) last = value;
  }
  return last;
}

/** Build the output filename `<stem>_<index>_<quantity>张.pdf`. */
export function labelOutputFilename(stem: string, index: number, quantity: number): string {
  const clean = stem.replace(/[\\/:*?"<>|]+/g, '_').trim() || '标签';
  return `${clean}_${index}_${quantity}张.pdf`;
}

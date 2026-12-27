/**
 * Pure prepress domain types.
 * No UI-library or runtime types (File is a standard DOM type used only in browser code).
 */

export type DirectionType = 'top' | 'right' | 'bottom' | 'left';

/** Rectangle in PDF point coordinates (1 pt = 1/72 inch). */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type TrimBox = Rect;
export type BleedBox = Rect;

/** [left, top, right, bottom] in millimetres. */
export type BleedMm = [number, number, number, number];

export interface SpotColor {
  id: string;
  name: string;
  /** Hex colour, e.g. #FF0000. */
  color: string;
  enabled: boolean;
}

export interface BleedRange {
  min: number;
  max: number;
}

/** A printing cylinder (版筒). */
export interface CylinderInfo {
  heightMm: number;
  teeth: number;
  impressions: number;
  spacingMm: number;
  rolls?: number;
}

export interface CylinderCandidate extends CylinderInfo {
  plateLengthMm: number;
  unitHeightMm: number;
}

/** One uploaded PDF item in the horizontal composition editor. */
export interface ComposeItem {
  /** Stable client-side identifier. */
  id: string;
  file: File;
  name: string;
  size: number;
  lastModified: number;
  trimBox: TrimBox;
  bleed: BleedMm;
  /** Whether to draw black registration marks (追标); otherwise 乱切. */
  isZhuiBiao: boolean;
  /** Vertical repeat count (纵向拼数). */
  countsY: number;
  /** Number of contained impressions in one mould (内涵拼数). */
  inY: number;
  /** Horizontal copies of this column (列数); 1 = original, 2 = duplicate once. */
  columns: number;
}

export interface ComposeOptions {
  /** Horizontal gap between columns, in points. */
  horizontalGapPt: number;
  /** Vertical gap between repeated items, in points. */
  verticalGapPt: number;
  showLabels: boolean;
  showMargin: boolean;
  direction: DirectionType;
  spotColors: SpotColor[];
}

/** Parameters for the single-page banding / registration-label tool. */
export interface BandingInfo {
  trimBox: TrimBox;
  bleed: BleedMm;
  isZhuiBiao: boolean;
  countsY: number;
  cylinder?: CylinderInfo;
  direction: DirectionType;
  spotColors: SpotColor[];
}

export interface PdfRenderOptions {
  /** Base-URL-resolved path to the embedded CJK font. */
  fontUrl: string;
}

import {cmyk, degrees, rgb, type PDFFont, type PDFPage} from 'pdf-lib';
import type {BleedMm, DirectionType, SpotColor} from '../domain/types';
import {DIRECTION_ARROW_SVG_PATH} from './directionArrowPath';
import {hexToRgb, mmToPt, ptToMm, truncateToWidth} from './units';

export const MARGIN_20MM = 20 * mmToPt(1);
export const LINE_LENGTH = 2 * mmToPt(1);
export const MARGIN = 2 * mmToPt(1);
export const FONT_SIZE = 8;
export const FONT_MARGIN = 2 * mmToPt(1);
export const THICKNESS = 0.5;
export const BLACK_LABEL = {widthMm: 4, heightMm: 3};

/** Magenta annotation colour used by prepress calipers. */
export const ANNOTATION_COLOR = cmyk(0, 1, 0, 0);
export const BLACK = cmyk(0, 0, 0, 1);
const GREY = cmyk(0, 0, 0, 0.6);

export function drawTruncatedText(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  font: PDFFont,
  size: number = FONT_SIZE,
  color = ANNOTATION_COLOR,
): void {
  const value = truncateToWidth(
    (s) => font.widthOfTextAtSize(s, size),
    text,
    maxWidth,
  );
  if (!value) return;
  page.drawText(value, {x, y, size, font, color});
}

/** Draw a horizontal dimension caliper and centred value. */
export function drawHorizontalCaliper(
  page: PDFPage,
  lengthPt: number,
  startX: number,
  y: number,
  font: PDFFont,
  label: string = `${ptToMm(lengthPt)}`,
): void {
  const endX = startX + lengthPt;
  const midY = y - LINE_LENGTH / 2;
  page.drawLine({start: {x: startX, y}, end: {x: startX, y: y - LINE_LENGTH}, thickness: THICKNESS, color: ANNOTATION_COLOR});
  page.drawLine({start: {x: startX, y: midY}, end: {x: endX, y: midY}, thickness: THICKNESS, color: ANNOTATION_COLOR});
  page.drawLine({start: {x: endX, y}, end: {x: endX, y: y - LINE_LENGTH}, thickness: THICKNESS, color: ANNOTATION_COLOR});

  const textWidth = font.widthOfTextAtSize(label, FONT_SIZE);
  page.drawText(label, {
    x: startX + (lengthPt - textWidth) / 2,
    y: midY + FONT_MARGIN - FONT_SIZE / 2,
    size: FONT_SIZE,
    color: ANNOTATION_COLOR,
    font,
  });
}

/** Draw a vertical dimension caliper and rotated centred value. */
export function drawVerticalCaliper(
  page: PDFPage,
  lengthPt: number,
  x: number,
  startY: number,
  font: PDFFont,
  rotation: 90 | 270 = 90,
  label: string = `${ptToMm(lengthPt)}`,
): void {
  const endY = startY - lengthPt;
  const midX = x + LINE_LENGTH / 2;
  page.drawLine({start: {x, y: startY}, end: {x: x + LINE_LENGTH, y: startY}, thickness: THICKNESS, color: ANNOTATION_COLOR});
  page.drawLine({start: {x: midX, y: startY}, end: {x: midX, y: endY}, thickness: THICKNESS, color: ANNOTATION_COLOR});
  page.drawLine({start: {x, y: endY}, end: {x: x + LINE_LENGTH, y: endY}, thickness: THICKNESS, color: ANNOTATION_COLOR});

  const textWidth = font.widthOfTextAtSize(label, FONT_SIZE);
  const textY =
    rotation === 90
      ? startY - (lengthPt - textWidth) / 2 - textWidth
      : startY - (lengthPt - textWidth) / 2;
  const textX = rotation === 90 ? midX - FONT_MARGIN : midX + FONT_MARGIN;
  page.drawText(label, {
    x: textX,
    y: textY,
    size: FONT_SIZE,
    color: ANNOTATION_COLOR,
    font,
    rotate: degrees(rotation),
  });
}

/**
 * Top dimension chain for the horizontal composition editor.
 *
 * The source PDF's trim box already contains the left bleed, visible artwork,
 * right bleed and the black registration label. Therefore the visible content
 * width is `trimWidth - L - R - blackLabelWidth`, and the four caliper segments
 * run contiguously from `trimLeft` to `trimLeft + trimWidth`.
 */
export function drawComposeTopAnnotations(
  page: PDFPage,
  trimLeft: number,
  trimTop: number,
  trimWidth: number,
  bleed: BleedMm,
  includeBlackLabel: boolean,
  font: PDFFont,
): void {
  const [leftMm, , rightMm] = bleed;
  const left = mmToPt(leftMm);
  const right = mmToPt(rightMm);
  const blackWidth = includeBlackLabel ? mmToPt(BLACK_LABEL.widthMm) : 0;
  const contentWidth = Math.max(0, trimWidth - left - right - blackWidth);
  // Lift the caliper chain higher above the artwork for clear visual separation.
  const y = trimTop + 8 * mmToPt(1);

  let cursor = trimLeft;
  drawHorizontalCaliper(page, left, cursor, y, font);
  cursor += left;
  drawHorizontalCaliper(page, contentWidth, cursor, y, font);
  cursor += contentWidth;
  drawHorizontalCaliper(page, right, cursor, y, font);
  cursor += right;
  if (includeBlackLabel) {
    drawHorizontalCaliper(page, blackWidth, cursor, y, font);
  }
}

/** Left height caliper for the horizontal composition editor. */
export function drawComposeLeftAnnotation(
  page: PDFPage,
  trimLeft: number,
  trimTop: number,
  trimHeight: number,
  inY: number,
  font: PDFFont,
): void {
  const x = trimLeft - MARGIN - LINE_LENGTH;
  const unitHeight = trimHeight / Math.max(1, inY);
  drawVerticalCaliper(page, unitHeight, x, trimTop, font, 90);
}

/** Right registration-mark height caliper for the last composed column. */
export function drawComposeRightAnnotation(
  page: PDFPage,
  trimRight: number,
  trimTop: number,
  trimHeight: number,
  font: PDFFont,
): void {
  const blackHeight = mmToPt(BLACK_LABEL.heightMm);
  const x = trimRight + MARGIN;
  const y = trimTop - trimHeight + blackHeight;
  drawVerticalCaliper(page, blackHeight, x, y, font, 270);
}

/** Top dimension chain for the single-page banding tool. */
export function drawBandingTopAnnotations(
  page: PDFPage,
  trimLeft: number,
  trimTop: number,
  trimWidth: number,
  bleed: BleedMm,
  font: PDFFont,
): void {
  const [leftMm, topMm, rightMm] = bleed;
  const left = mmToPt(leftMm);
  const top = mmToPt(topMm);
  const right = mmToPt(rightMm);
  const y = trimTop + top + LINE_LENGTH + MARGIN;

  drawHorizontalCaliper(page, left, trimLeft - left, y, font);
  drawHorizontalCaliper(page, trimWidth, trimLeft, y, font);
  drawHorizontalCaliper(page, right, trimLeft + trimWidth, y, font);
}

/** Left per-mould height caliper for the single-page banding tool. */
export function drawBandingLeftAnnotation(
  page: PDFPage,
  bleedLeft: number,
  bleedTop: number,
  bleedHeight: number,
  countsY: number,
  font: PDFFont,
): void {
  const x = bleedLeft - MARGIN - LINE_LENGTH;
  const unitHeight = bleedHeight / Math.max(1, countsY);
  drawVerticalCaliper(page, unitHeight, x, bleedTop + bleedHeight, font, 90);
}

/** Draw black registration marks along the right edge of the bleed box. */
export function drawBlackRegistrationMarks(
  page: PDFPage,
  bleedLeft: number,
  bleedBottom: number,
  bleedWidth: number,
  bleedHeight: number,
  countsY: number,
  font: PDFFont,
): void {
  const width = mmToPt(BLACK_LABEL.widthMm);
  const height = mmToPt(BLACK_LABEL.heightMm);
  const unitHeight = bleedHeight / Math.max(1, countsY);
  const x = bleedLeft + bleedWidth;

  for (let i = 0; i < Math.max(1, countsY); i += 1) {
    page.drawRectangle({
      x,
      y: bleedBottom + unitHeight * i,
      width,
      height,
      color: BLACK,
    });
  }

  const topY = bleedBottom + bleedHeight + LINE_LENGTH + MARGIN;
  drawHorizontalCaliper(page, width, x, topY, font);
  drawVerticalCaliper(page, height, x + width + MARGIN, bleedBottom + height, font, 270);
}

/** Draw spot colour swatches and names in the top-left corner. */
export function drawSpotColorMarks(
  page: PDFPage,
  spotColors: SpotColor[] | undefined,
  font: PDFFont,
  pageHeight: number,
): void {
  const startX = 5;
  const startY = pageHeight - 15;
  const swatch = 10;
  const rowHeight = 15;

  (spotColors ?? [])
    .filter((color) => color.enabled)
    .forEach((color, index) => {
      const y = startY - rowHeight * index;
      const [r, g, b] = hexToRgb(color.color);
      page.drawRectangle({
        x: startX,
        y,
        width: swatch,
        height: swatch,
        color: rgb(r, g, b),
        borderWidth: 0.5,
        borderColor: BLACK,
      });

      const name = color.name.replace(/^PANTONE\s+/i, '');
      drawTruncatedText(page, name, startX + swatch + 5, y + swatch / 2 - 3, pageWidthLimit(page), font, 7, BLACK);
    });
}

function pageWidthLimit(page: PDFPage): number {
  return page.getMediaBox().width - 25;
}

/** Draw the magenta 20x20mm direction arrow in the top-right corner. */
export function drawDirectionArrow(page: PDFPage, direction: DirectionType): void {
  const {width, height} = page.getMediaBox();
  const area = 20 * mmToPt(1);
  const areaX = width - area;
  const areaY = height;

  let arrowX: number;
  let arrowY: number;
  let rotateAngle: number;

  switch (direction) {
    case 'bottom':
      rotateAngle = 180;
      arrowX = width;
      arrowY = areaY - area;
      break;
    case 'right':
      rotateAngle = 270;
      arrowX = areaX + 20 * mmToPt(1);
      arrowY = areaY;
      break;
    case 'left':
      rotateAngle = 90;
      arrowX = areaX;
      arrowY = areaY - 8 * mmToPt(1);
      break;
    case 'top':
    default:
      rotateAngle = 0;
      arrowX = width - 8 * mmToPt(1);
      arrowY = areaY;
      break;
  }

  page.drawSvgPath(DIRECTION_ARROW_SVG_PATH, {
    x: arrowX,
    y: arrowY,
    scale: 1,
    color: ANNOTATION_COLOR,
    rotate: degrees(rotateAngle),
  });
}

/** Yellow dashed guide marking the 20mm safe margin. */
export function drawMarginGuide(page: PDFPage, pageWidth: number, pageHeight: number): void {
  const inset = MARGIN_20MM;
  page.drawRectangle({
    x: inset,
    y: inset,
    width: pageWidth - 2 * inset,
    height: pageHeight - 2 * inset,
    borderColor: cmyk(0, 0, 1, 0),
    borderWidth: 0.5,
    borderDashArray: [2, 2],
  });
}

/** Draw file metadata (name, size, tooth info) with automatic truncation. */
export function drawMetadataLines(
  page: PDFPage,
  lines: string[],
  x: number,
  y: number,
  maxWidth: number,
  font: PDFFont,
): void {
  lines.forEach((line, index) => {
    const size = index === 0 ? FONT_SIZE : 6;
    drawTruncatedText(
      page,
      line,
      x,
      y - FONT_SIZE * (index + 1),
      maxWidth,
      font,
      size,
      index === 0 ? ANNOTATION_COLOR : GREY,
    );
  });
}

import type {BandingInfo, PdfRenderOptions} from '../domain/types';
import {
  BLACK_LABEL,
  drawBandingLeftAnnotation,
  drawBandingTopAnnotations,
  drawBlackRegistrationMarks,
  drawDirectionArrow,
  drawMetadataLines,
  drawSpotColorMarks,
  FONT_SIZE,
  MARGIN_20MM,
} from './annotations';
import {embedPrepressFont, loadPdfLib} from './document';
import {mmToPt, ptToMm, round3} from './units';

/**
 * Build a single-page banding / registration-label PDF from the first page of
 * the uploaded file. Replaces the original two-document + translateContent
 * pipeline with a single deterministic coordinate transform.
 */
export async function buildBandingLabelPdf(
  file: File,
  info: BandingInfo,
  options: PdfRenderOptions,
): Promise<Uint8Array | null> {
  const {PDFDocument} = await loadPdfLib();
  const source = await PDFDocument.load(await file.arrayBuffer());
  const sourcePage = source.getPage(0);
  const {x, y, width, height} = sourcePage.getTrimBox();

  const [leftMm, topMm, rightMm, bottomMm] = info.bleed;
  const left = mmToPt(leftMm);
  const top = mmToPt(topMm);
  const right = mmToPt(rightMm);
  const bottom = mmToPt(bottomMm);
  const blackLabelWidth = info.isZhuiBiao ? mmToPt(BLACK_LABEL.widthMm) : 0;
  const countsY = Math.max(1, info.countsY || 1);

  const bleedBox = {
    x: x - left,
    y: y - bottom,
    width: width + left + right,
    height: height + top + bottom,
  };

  const pageWidth = bleedBox.width + 2 * MARGIN_20MM + blackLabelWidth;
  const pageHeight = bleedBox.height + 2 * MARGIN_20MM;

  const target = await PDFDocument.create();
  const font = await embedPrepressFont(target, options.fontUrl);
  const page = target.addPage([pageWidth, pageHeight]);

  // Position the cropped source page (trim box + bleed) at the 20mm margin.
  const embedded = await target.embedPage(sourcePage, {
    left: bleedBox.x,
    bottom: bleedBox.y,
    right: bleedBox.x + bleedBox.width,
    top: bleedBox.y + bleedBox.height,
  });
  page.drawPage(embedded, {
    x: MARGIN_20MM,
    y: MARGIN_20MM,
    width: bleedBox.width,
    height: bleedBox.height,
  });

  const trimLeft = MARGIN_20MM + left;
  const trimTop = MARGIN_20MM + bottom + height;
  const bleedLeft = MARGIN_20MM;
  const bleedBottom = MARGIN_20MM;

  // Set precise PDF page boxes for downstream prepress software.
  page.setTrimBox(trimLeft, MARGIN_20MM + bottom, width, height);
  page.setBleedBox(bleedLeft, bleedBottom, bleedBox.width + blackLabelWidth, bleedBox.height);

  drawBandingTopAnnotations(page, trimLeft, trimTop, width, info.bleed, font);
  drawBandingLeftAnnotation(
    page,
    bleedLeft,
    bleedBottom,
    bleedBox.height,
    countsY,
    font,
  );

  if (info.isZhuiBiao) {
    drawBlackRegistrationMarks(
      page,
      bleedLeft,
      bleedBottom,
      bleedBox.width,
      bleedBox.height,
      countsY,
      font,
    );
  }

  const totalWidth = width + left + right + blackLabelWidth;
  const lines = [
    `名称:${file.name}`,
    `日期:${new Date(file.lastModified).toLocaleString()}`,
    `尺寸:${ptToMm(width)}×${ptToMm(height / countsY)}mm   门幅:${ptToMm(totalWidth)}mm`,
  ];
  if (info.cylinder) {
    lines.push(
      `齿数:${info.cylinder.teeth}齿 _ ${info.cylinder.impressions * countsY}拼 _ 间距${round3(info.cylinder.spacingMm)}mm`,
    );
  }
  drawMetadataLines(page, lines, bleedLeft, bleedBottom - FONT_SIZE, bleedBox.width, font);

  drawDirectionArrow(page, info.direction);
  drawSpotColorMarks(page, info.spotColors, font, pageHeight);

  return target.save();
}

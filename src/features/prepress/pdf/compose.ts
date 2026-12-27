import {cmyk, type PDFEmbeddedPage} from 'pdf-lib';
import type {ComposeItem, ComposeOptions, PdfRenderOptions, TrimBox} from '../domain/types';
import {
  drawComposeLeftAnnotation,
  drawComposeRightAnnotation,
  drawComposeTopAnnotations,
  drawDirectionArrow,
  drawMarginGuide,
  drawMetadataLines,
  drawSpotColorMarks,
  FONT_SIZE,
  MARGIN_20MM,
} from './annotations';
import {embedPrepressFont, loadPdfLib} from './document';
import {PT_PER_MM, ptToMm} from './units';

/** Generate an annotated single-page preview for one composed item. */
export async function expandSinglePageMargin(
  item: ComposeItem,
  options: PdfRenderOptions & Pick<ComposeOptions, 'direction' | 'spotColors'>,
): Promise<Uint8Array | null> {
  const {PDFDocument} = await loadPdfLib();
  const source = await PDFDocument.load(await item.file.arrayBuffer());
  const target = await PDFDocument.create();
  const font = await embedPrepressFont(target, options.fontUrl);

  for (const page of source.getPages()) {
    const {x, y, width, height} = page.getTrimBox();
    const newWidth = width + 2 * MARGIN_20MM;
    const newHeight = height + 2 * MARGIN_20MM;
    const newPage = target.addPage([newWidth, newHeight]);

    const embedded = await target.embedPage(page, {
      left: x,
      bottom: y,
      right: x + width,
      top: y + height,
    });
    newPage.drawPage(embedded, {
      x: MARGIN_20MM,
      y: MARGIN_20MM,
      width,
      height,
    });

    const trimLeft = MARGIN_20MM;
    const trimTop = height + MARGIN_20MM;
    drawComposeTopAnnotations(
      newPage,
      trimLeft,
      trimTop,
      width,
      item.bleed,
      item.isZhuiBiao,
      font,
    );
    drawComposeLeftAnnotation(newPage, trimLeft, trimTop, height, item.inY, font);
    if (item.isZhuiBiao) {
      drawComposeRightAnnotation(newPage, trimLeft + width, trimTop, height, font);
    }

    drawMetadataLines(
      newPage,
      [item.name, `${ptToMm(width)}×${ptToMm(height)}mm`],
      MARGIN_20MM,
      MARGIN_20MM - FONT_SIZE,
      width,
      font,
    );
    drawDirectionArrow(newPage, options.direction);
    drawSpotColorMarks(newPage, options.spotColors, font, newHeight);
  }

  return target.save();
}

interface PreparedColumn {
  item: ComposeItem;
  trimBox: TrimBox;
  countsY: number;
  inY: number;
  totalHeight: number;
  embedded: PDFEmbeddedPage;
}

/**
 * Horizontally compose multiple PDFs, with optional vertical repetition,
 * horizontal column duplication (columns), dimension calipers, file labels,
 * margin guide, direction arrow and spot colours.
 */
export async function composePages(
  items: ComposeItem[],
  options: ComposeOptions & PdfRenderOptions,
): Promise<Uint8Array | null> {
  if (items.length === 0) return null;

  const {PDFDocument} = await loadPdfLib();
  const target = await PDFDocument.create();
  const font = await embedPrepressFont(target, options.fontUrl);

  const prepared: PreparedColumn[] = [];

  for (const item of items) {
    const source = await PDFDocument.load(await item.file.arrayBuffer());
    const firstPage = source.getPage(0);
    const trimBox = firstPage.getTrimBox();
    const countsY = Math.max(1, item.countsY || 1);
    const inY = Math.max(1, item.inY || 1);
    const totalHeight =
      trimBox.height * countsY + options.verticalGapPt * (countsY - 1);

    prepared.push({
      item,
      trimBox,
      countsY,
      inY,
      totalHeight,
      embedded: await target.embedPage(firstPage, {
        left: trimBox.x,
        bottom: trimBox.y,
        right: trimBox.x + trimBox.width,
        top: trimBox.y + trimBox.height,
      }),
    });
  }

  // Expand each item into `columns` horizontal copies.
  const slots = prepared.flatMap((col) =>
    Array.from({length: Math.max(1, col.item.columns || 1)}, () => col),
  );

  const totalWidth =
    slots.reduce((sum, col) => sum + col.trimBox.width, 0) +
    options.horizontalGapPt * (slots.length - 1);
  const maxHeight = Math.max(...slots.map((col) => col.totalHeight));
  const pageWidth = totalWidth + 2 * MARGIN_20MM;
  const pageHeight = maxHeight + 2 * MARGIN_20MM;
  const page = target.addPage([pageWidth, pageHeight]);

  drawMetadataLines(
    page,
    ['单位: mm', `日期: ${new Date().toLocaleString()}`],
    2 * PT_PER_MM,
    FONT_SIZE * 2,
    pageWidth - 4 * PT_PER_MM,
    font,
  );

  let currentX = MARGIN_20MM;

  slots.forEach((column, index) => {
    const {item, trimBox, countsY, inY, totalHeight, embedded} = column;
    const pageYStart = MARGIN_20MM + (maxHeight - totalHeight) / 2;
    const topY = pageYStart + totalHeight;

    for (let repeat = 0; repeat < countsY; repeat += 1) {
      const yOffset = pageYStart + repeat * (trimBox.height + options.verticalGapPt);
      page.drawPage(embedded, {
        x: currentX,
        y: yOffset,
        width: trimBox.width,
        height: trimBox.height,
      });
    }

    if (options.showLabels) {
      drawComposeTopAnnotations(
        page,
        currentX,
        topY,
        trimBox.width,
        item.bleed,
        item.isZhuiBiao,
        font,
      );
      if (index === 0) {
        drawComposeLeftAnnotation(
          page,
          currentX,
          topY,
          trimBox.height,
          inY,
          font,
        );
      }
      if (index === slots.length - 1 && item.isZhuiBiao) {
        drawComposeRightAnnotation(
          page,
          currentX + trimBox.width,
          topY,
          totalHeight,
          font,
        );
      }
      drawMetadataLines(
        page,
        [item.name, `门幅:${ptToMm(trimBox.width)}×${ptToMm(trimBox.height)}mm`],
        currentX,
        pageYStart - FONT_SIZE,
        trimBox.width - 4 * PT_PER_MM,
        font,
      );

      if (index < slots.length - 1 && options.horizontalGapPt > 0) {
        const dividerX = currentX + trimBox.width + options.horizontalGapPt / 2;
        page.drawLine({
          start: {x: dividerX, y: MARGIN_20MM},
          end: {x: dividerX, y: pageHeight - MARGIN_20MM},
          thickness: 0.5,
          color: cmyk(0, 0, 0, 0.5),
          dashArray: [2, 2],
        });
      }
    }

    currentX += trimBox.width + options.horizontalGapPt;
  });

  if (options.showMargin) {
    drawMarginGuide(page, pageWidth, pageHeight);
  }
  drawDirectionArrow(page, options.direction);
  drawSpotColorMarks(page, options.spotColors, font, pageHeight);

  return target.save();
}

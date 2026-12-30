import JSZip from 'jszip';
import {
  fitContentToSheet,
  labelOutputFilename,
  LABEL_SHEET,
  mmToPt,
  parsePrintQuantity,
  ptToMm,
  type LabelLayoutOptions,
  type LabelPlacement,
} from '../domain/labelExtract';
import {loadPdfLib} from './document';

type PdfJs = typeof import('pdfjs-dist/legacy/build/pdf.mjs');

interface Primitive {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  text: string;
}

interface Row {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  text: string;
}

const WORKER_CDN_URLS = [
  'https://gcore.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/js/pdf.worker.min.mjs',
  'https://cdn.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/js/pdf.worker.min.mjs',
  'https://fastly.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/js/pdf.worker.min.mjs',
];

let workerPortPromise: Promise<Worker | null> | null = null;

/**
 * GitHub Pages is slow for the 1.3 MB pdf.js worker, so race public CDN mirrors
 * against the local copy and hand pdfjs a ready module Worker.
 */
function prepareWorkerPort(workerSrc?: string): Promise<Worker | null> {
  if (typeof Worker === 'undefined' || typeof fetch === 'undefined') {
    return Promise.resolve(null);
  }
  if (!workerPortPromise) {
    const sources = [...WORKER_CDN_URLS, ...(workerSrc ? [workerSrc] : [])];
    workerPortPromise = new Promise<Worker>((resolve, reject) => {
      const controller = new AbortController();
      let settled = false;
      let remaining = sources.length;
      let lastError: unknown;
      sources.forEach((url) => {
        fetch(url, {signal: controller.signal})
          .then((res) => {
            if (!res.ok) throw new Error(`worker ${res.status}`);
            return res.text();
          })
          .then((code) => {
            if (settled || code.length < 10000) return;
            settled = true;
            controller.abort();
            const blobUrl = URL.createObjectURL(new Blob([code], {type: 'text/javascript'}));
            resolve(new Worker(blobUrl, {type: 'module'}));
          })
          .catch((err) => {
            lastError = err;
            remaining -= 1;
            if (!settled && remaining === 0) {
              settled = true;
              reject(lastError ?? new Error('worker 加载失败'));
            }
          });
      });
    }).catch(() => null); // pdfjs will fall back to workerSrc if no mirror succeeds
  }
  return workerPortPromise;
}

/** Lazy-load pdfjs only when label extraction is used (never during SSR). */
async function loadPdfJs(workerSrc?: string): Promise<PdfJs> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const port = await prepareWorkerPort(workerSrc);
  if (port) {
    pdfjs.GlobalWorkerOptions.workerPort = port as any;
  } else if (workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
  }
  return pdfjs;
}

function multiplyMatrix(a: number[], b: number[]): number[] {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

/** Collect text, image and vector-path bounding boxes in top-down PDF points. */
async function collectPrimitives(pdfjs: PdfJs, page: any): Promise<Primitive[]> {
  const W: number = page.view[2];
  const H: number = page.view[3];
  const items: Primitive[] = [];

  const textContent = await page.getTextContent();
  for (const item of textContent.items) {
    if (!item.str || !item.str.trim()) continue;
    const t = item.transform;
    const h = item.height || 9;
    items.push({
      x0: t[4],
      y0: H - t[5] - h,
      x1: t[4] + item.width,
      y1: H - t[5],
      text: item.str.trim(),
    });
  }

  const OPS = pdfjs.OPS;
  const opList = await page.getOperatorList();
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack: number[][] = [];
  for (let i = 0; i < opList.fnArray.length; i += 1) {
    const fn = opList.fnArray[i];
    const args = opList.argsArray[i];
    if (fn === OPS.save) {
      stack.push([...ctm]);
    } else if (fn === OPS.restore) {
      ctm = stack.pop() ?? [1, 0, 0, 1, 0, 0];
    } else if (fn === OPS.transform) {
      ctm = multiplyMatrix(ctm, args);
    } else if (fn === OPS.paintImageXObject) {
      const x = ctm[4];
      const y = ctm[5];
      const w = ctm[0];
      const h = ctm[3];
      if (w > 0 && h > 0) {
        items.push({x0: x, y0: H - y - h, x1: x + w, y1: H - y, text: ''});
      }
    } else if (fn === OPS.constructPath && args?.[2]) {
      const [x0, y0, x1, y1] = args[2];
      // Ignore full-page background rectangles.
      if (x1 - x0 > 0.9 * W && y1 - y0 > 0.9 * H) continue;
      items.push({x0, y0: H - y1, x1, y1: H - y0, text: ''});
    }
  }
  return items;
}

function clusterRows(items: Primitive[]): Row[] {
  const sorted = [...items].sort((a, b) => a.y0 - b.y0);
  const rows: Row[] = [];
  for (const item of sorted) {
    const last = rows[rows.length - 1];
    if (last && item.y0 <= last.y1 + 3) {
      last.y1 = Math.max(last.y1, item.y1);
      last.x0 = Math.min(last.x0, item.x0);
      last.x1 = Math.max(last.x1, item.x1);
      last.text += ' ' + item.text;
    } else {
      rows.push({...item});
    }
  }
  return rows;
}

/**
 * Detect the label block on one page:
 * anchor on the label's identifying text, take the largest vertical gap above it
 * as the boundary against the order description, and extend to the footer line.
 */
function detectBoxFromRows(rows: Row[], W: number, H: number): [number, number, number, number] {
  if (rows.length === 0) return [0, 0, W, H];

  const anchor = rows.findIndex((r) => /LOT NO|NET WEIGHT|MADE IN CHINA/i.test(r.text));
  const fallbackAnchor = anchor >= 0 ? anchor : rows.findIndex((r) => /RUNTU|DISPERSE/i.test(r.text));
  const a = fallbackAnchor >= 0 ? fallbackAnchor : Math.floor(rows.length / 2);

  let bottom = a;
  for (let i = a; i < rows.length; i += 1) {
    if (/ZHEJIANG RUNTU|runtuchem\.com|FOR INDUSTRIAL USE/i.test(rows[i].text)) {
      bottom = i;
    }
  }

  let start = 0;
  let maxGap = -1;
  for (let i = 1; i <= a; i += 1) {
    const gap = rows[i].y0 - rows[i - 1].y1;
    if (gap > maxGap) {
      maxGap = gap;
      start = i;
    }
  }

  const block = rows.slice(start, bottom + 1);
  return [
    Math.min(...block.map((r) => r.x0)),
    Math.min(...block.map((r) => r.y0)),
    Math.max(...block.map((r) => r.x1)),
    Math.max(...block.map((r) => r.y1)),
  ];
}

export interface DetectedLabelBox {
  page: number;
  /** Top-down PDF points [x0, y0, x1, y1]. */
  boxPt: [number, number, number, number];
  pageWidthPt: number;
  pageHeightPt: number;
  /** Print quantity parsed from "做 N 张" on that page. */
  quantity: number | null;
}

/** Detect one label content box and its print quantity per page. */
export async function detectLabelBoxes(
  data: Uint8Array,
  workerSrc?: string,
): Promise<DetectedLabelBox[]> {
  const pdfjs = await loadPdfJs(workerSrc);
  const doc = await pdfjs.getDocument({
    data: new Uint8Array(data),
    useSystemFonts: true,
  }).promise;
  const results: DetectedLabelBox[] = [];
  try {
    for (let p = 1; p <= doc.numPages; p += 1) {
      const page = await doc.getPage(p);
      const W: number = page.view[2];
      const H: number = page.view[3];
      const rows = clusterRows(await collectPrimitives(pdfjs, page));
      results.push({
        page: p,
        boxPt: detectBoxFromRows(rows, W, H),
        pageWidthPt: W,
        pageHeightPt: H,
        quantity: parsePrintQuantity(rows.map((r) => r.text).join(' ')),
      });
    }
  } finally {
    // pdfjs v6 exposes cleanup(); older builds use destroy().
    if (typeof (doc as any).cleanup === 'function') {
      await (doc as any).cleanup();
    } else if (typeof (doc as any).destroy === 'function') {
      await (doc as any).destroy();
    }
  }
  return results;
}

export interface ExtractedLabelFile {
  index: number;
  quantity: number | null;
  filename: string;
  bytes: Uint8Array;
  placement: LabelPlacement;
}

export interface LabelExtractionResult {
  /** Individual single-page PDFs named `<stem>_<index>_<quantity>张.pdf`. */
  files: ExtractedLabelFile[];
  /** ZIP archive containing only the individual PDFs. */
  zip: Uint8Array;
  zipFilename: string;
}

/** Build placed geometry for each detected box with the given margin/trim. */
export function computePlacements(
  detected: DetectedLabelBox[],
  options: LabelLayoutOptions,
): LabelPlacement[] {
  const padPt = mmToPt(options.padMm);
  const trimPt = {
    top: mmToPt(options.trim.top),
    right: mmToPt(options.trim.right),
    bottom: mmToPt(options.trim.bottom),
    left: mmToPt(options.trim.left),
  };
  return detected.map(({boxPt, pageWidthPt, pageHeightPt}) => {
    const [rawX0, rawY0, rawX1, rawY1] = boxPt;
    const x0 = Math.max(0, Math.min(pageWidthPt, rawX0 - padPt + trimPt.left));
    const y0 = Math.max(0, Math.min(pageHeightPt, rawY0 - padPt + trimPt.top));
    const x1 = Math.max(x0 + 1, Math.min(pageWidthPt, rawX1 + padPt - trimPt.right));
    const y1 = Math.max(y0 + 1, Math.min(pageHeightPt, rawY1 + padPt - trimPt.bottom));
    const contentWidthMm = ptToMm(x1 - x0);
    const contentHeightMm = ptToMm(y1 - y0);
    return {
      cropPt: [x0, y0, x1, y1],
      contentWidthMm,
      contentHeightMm,
      ...fitContentToSheet(
        contentWidthMm,
        contentHeightMm,
        options.marginMm,
        options.widthMm,
        options.heightMm,
      ),
    };
  });
}

/**
 * Extract each page's label region as vector content into an output PDF
 * named `<stem>_<index>_<quantity>张.pdf`, using the "做 N 张" quantity
 * found on that page (index guarantees unique names even when quantities match).
 */
export async function extractLabelsToPdf(
  sourceBytes: Uint8Array,
  stem: string,
  options: LabelLayoutOptions,
  workerSrc?: string,
): Promise<LabelExtractionResult> {
  const detected = await detectLabelBoxes(sourceBytes, workerSrc);
  const placements = computePlacements(detected, options);
  const {PDFDocument} = await loadPdfLib();
  const source = await PDFDocument.load(sourceBytes);
  const zip = new JSZip();
  const files: ExtractedLabelFile[] = [];

  const sheetWidthPt = mmToPt(options.widthMm || LABEL_SHEET.widthMm);
  const sheetHeightPt = mmToPt(options.heightMm || LABEL_SHEET.heightMm);
  const baseName = stem.replace(/[\\/:*?"<>|]+/g, '_').trim() || '标签';
  const totalQuantity = detected.reduce((sum, d) => sum + (d.quantity ?? 0), 0);

  for (let i = 0; i < placements.length; i += 1) {
    const placement = placements[i];
    const quantity = detected[i].quantity ?? i + 1;
    const filename = labelOutputFilename(baseName, i + 1, quantity);

    const srcPage = source.getPage(i);
    const pageH = srcPage.getHeight();
    const [x0, y0, x1, y1] = placement.cropPt;
    const one = await PDFDocument.create();
    const embedded = await one.embedPage(srcPage, {
      left: x0,
      bottom: pageH - y1,
      right: x1,
      top: pageH - y0,
    });
    one.addPage([sheetWidthPt, sheetHeightPt]).drawPage(embedded, {
      x: mmToPt(placement.xMm),
      y: mmToPt(placement.yMm),
      width: mmToPt(placement.placedWidthMm),
      height: mmToPt(placement.placedHeightMm),
    });
    const bytes = await one.save();
    files.push({index: i + 1, quantity: detected[i].quantity, filename, bytes, placement});
    zip.file(filename, bytes);
  }

  const zipBytes = await zip.generateAsync({type: 'uint8array', compression: 'DEFLATE'});
  const labelCount = totalQuantity || files.length;
  return {
    files,
    zip: zipBytes,
    zipFilename: `${baseName}_${labelCount}张_逐张.zip`,
  };
}

/** Package arbitrary named PDFs from multiple source files into one ZIP. */
export async function buildBatchZip(
  files: Array<{filename: string; bytes: Uint8Array}>,
): Promise<Uint8Array> {
  const zip = new JSZip();
  const used = new Set<string>();
  for (const {filename, bytes} of files) {
    let name = filename;
    let n = 2;
    while (used.has(name)) {
      const dot = filename.lastIndexOf('.');
      name = `${filename.slice(0, dot)}_${n}${filename.slice(dot)}`;
      n += 1;
    }
    used.add(name);
    zip.file(name, bytes);
  }
  return zip.generateAsync({type: 'uint8array', compression: 'DEFLATE'});
}

export function downloadBytes(
  bytes: Uint8Array,
  filename: string,
  mime = 'application/pdf',
): void {
  const url = URL.createObjectURL(new Blob([bytes.slice()], {type: mime}));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

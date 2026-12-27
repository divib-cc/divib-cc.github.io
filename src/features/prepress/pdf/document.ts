import type {PDFFont, PDFDocument, PDFPage} from 'pdf-lib';
import type {TrimBox} from '../domain/types';

/** Load pdf-lib lazily so it is never evaluated during Docusaurus SSR. */
export const loadPdfLib = () => import('pdf-lib');

const fontBytesCache = new Map<string, Promise<ArrayBuffer>>();

// Full CJK TTF is ~9.3 MB; GitHub Pages itself is slow for large files, so
// fetch from public CDN mirrors in parallel and use the first complete response.
const FONT_LOAD_TIMEOUT_MS = 60000;
const MIN_FONT_BYTES = 1_000_000; // reject CDN/404 HTML error pages

const FONT_CDN_URLS = [
  'https://gcore.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/fonts/Alibaba-PuHuiTi-Regular.ttf',
  'https://cdn.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/fonts/Alibaba-PuHuiTi-Regular.ttf',
  'https://fastly.jsdelivr.net/gh/divib-cc/divib-cc.github.io@main/static/fonts/Alibaba-PuHuiTi-Regular.ttf',
];

async function fetchFont(
  url: string,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<ArrayBuffer> {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, {once: true});
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {signal: controller.signal});
    if (!response.ok) throw new Error(`字体加载失败: ${url} (${response.status})`);
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength < MIN_FONT_BYTES) {
      throw new Error(`字体内容不完整: ${url} (${bytes.byteLength} B)`);
    }
    return bytes;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

function getFontBytes(fontUrl: string): Promise<ArrayBuffer> {
  let cached = fontBytesCache.get(fontUrl);
  if (!cached) {
    const sources = [...FONT_CDN_URLS, fontUrl];
    cached = (async () => {
      const race = new AbortController();
      return new Promise<ArrayBuffer>((resolve, reject) => {
        let settled = false;
        let remaining = sources.length;
        let lastError: unknown;

        sources.forEach((url) => {
          fetchFont(url, FONT_LOAD_TIMEOUT_MS, race.signal)
            .then((bytes) => {
              if (settled) return;
              settled = true;
              race.abort(); // cancel slower mirrors to free bandwidth
              console.info(`[prepress] CJK font loaded from ${url}`);
              resolve(bytes);
            })
            .catch((error) => {
              lastError = error;
              remaining -= 1;
              if (!settled && remaining === 0) {
                settled = true;
                reject(lastError ?? new Error('全部字体源加载失败'));
              }
            });
        });
      });
    })().catch((error) => {
      fontBytesCache.delete(fontUrl); // allow retry on next generation
      throw error;
    });
    fontBytesCache.set(fontUrl, cached);
  }
  return cached;
}

/** Embed the CJK font with subsetting, falling back to Helvetica if unavailable. */
export async function embedPrepressFont(
  pdfDoc: PDFDocument,
  fontUrl: string,
): Promise<PDFFont> {
  try {
    const {default: fontkit} = await import('@pdf-lib/fontkit');
    pdfDoc.registerFontkit(fontkit);
    const bytes = await getFontBytes(fontUrl);
    return await pdfDoc.embedFont(bytes, {subset: true});
  } catch (error) {
    console.warn('[prepress] CJK font unavailable, using Helvetica:', error);
    return pdfDoc.embedFont('Helvetica');
  }
}

/** Read the first page's trim box (the Adobe Illustrator artboard). */
export async function readFirstTrimBox(file: File): Promise<TrimBox> {
  const {PDFDocument: PdfDoc} = await loadPdfLib();
  const doc = await PdfDoc.load(await file.arrayBuffer());
  const {x, y, width, height} = doc.getPage(0).getTrimBox();
  return {x, y, width, height};
}

/** Create a blob URL for a generated PDF. Caller must revoke it. */
export function createPdfBlobUrl(bytes: Uint8Array): string {
  const blob = new Blob([bytes.slice()], {type: 'application/pdf'});
  return URL.createObjectURL(blob);
}

/** Trigger a browser download of generated PDF bytes. */
export function downloadPdfBytes(bytes: Uint8Array, filename: string): void {
  const url = createPdfBlobUrl(bytes);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function formatFileSize(size?: number): string {
  if (!size) return '未知大小';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(0)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export type {PDFPage};

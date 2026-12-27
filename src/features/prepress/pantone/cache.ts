import {ACBParser, type PantoneColor} from './acb';

let cachedColors: PantoneColor[] | null = null;
let pending: Promise<PantoneColor[]> | null = null;

/** Load and cache the Pantone Solid Coated library (single network request). */
export function loadPantoneColors(url: string): Promise<PantoneColor[]> {
  if (cachedColors) return Promise.resolve(cachedColors);
  if (pending) return pending;

  pending = (async () => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Pantone 色库加载失败 (${response.status})`);
    }
    const colors = new ACBParser(await response.arrayBuffer()).parse();
    cachedColors = colors;
    return colors;
  })().catch((error) => {
    pending = null; // allow retry
    throw error;
  });

  return pending;
}

/** Warm the cache without surfacing errors to the caller. */
export function preloadPantoneColors(url: string): void {
  loadPantoneColors(url).catch(() => {});
}

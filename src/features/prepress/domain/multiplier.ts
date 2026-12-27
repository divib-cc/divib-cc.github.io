import {MAX_MULTIPLIER_RESULT} from './constants';

export interface MultiplierResult {
  x: number;
  y: number;
  multiplierX: number;
  multiplierY: number;
  productX: number;
  productY: number;
  /** p = (x * multiplierX) / (y * multiplierY) */
  percentage: number;
  /** y * p * multiplierY, which equals productX by construction. */
  verification: number;
  /** |productX - productY| */
  difference: number;
  /** (x * multiplierX) / multiplierY */
  value: number;
}

/**
 * Find integer multipliers (n1, n2) such that x*n1 and y*n2 are both
 * < maxResult and closest to each other.
 */
export function findClosestMultipliers(
  x: number,
  y: number,
  maxResult: number = MAX_MULTIPLIER_RESULT,
): MultiplierResult | null {
  if (!Number.isFinite(x) || !Number.isFinite(y) || x <= 0 || y <= 0) {
    return null;
  }

  const limitX = Math.floor(maxResult / x);
  const limitY = Math.floor(maxResult / y);
  if (limitX < 1 || limitY < 1) return null;

  let bestDiff = Infinity;
  let multiplierX = 1;
  let multiplierY = 1;

  for (let n1 = 1; n1 <= limitX; n1 += 1) {
    const productX = x * n1;
    for (let n2 = 1; n2 <= limitY; n2 += 1) {
      const diff = Math.abs(productX - y * n2);
      if (diff < bestDiff) {
        bestDiff = diff;
        multiplierX = n1;
        multiplierY = n2;
      }
    }
  }

  const productX = x * multiplierX;
  const productY = y * multiplierY;
  const percentage = productX / productY;

  return {
    x,
    y,
    multiplierX,
    multiplierY,
    productX,
    productY,
    percentage,
    verification: y * percentage * multiplierY,
    difference: bestDiff,
    value: productX / multiplierY,
  };
}

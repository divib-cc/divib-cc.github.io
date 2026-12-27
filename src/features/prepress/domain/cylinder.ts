import {
  getCylinderRolls,
  MAX_TEETH,
  MIN_TEETH,
  TOOTH_PITCH_MM,
} from './constants';
import type {BleedRange, CylinderCandidate, CylinderInfo} from './types';

const round3 = (n: number): number => Math.round(n * 1000) / 1000;
const EPSILON = 1e-6;

export interface CylinderTableOptions extends BleedRange {
  /** Trim height in millimetres. */
  heightMm: number;
  /** Optional minimum number of colour stations (根数) to filter by. */
  minRolls?: number;
}

/**
 * Compute every cylinder in [MIN_TEETH, MAX_TEETH] whose spacing falls in the
 * requested range. Impressions = floor(plateLength / (height + minSpacing)).
 * Spacing = (plateLength - impressions * height) / impressions.
 */
export function computeCylinderCandidates(
  heightMm: number,
  range: BleedRange,
): CylinderCandidate[] {
  if (!Number.isFinite(heightMm) || heightMm <= 0 || range.min < 0 || range.max < range.min) {
    return [];
  }

  const result: CylinderCandidate[] = [];

  for (let teeth = MIN_TEETH; teeth <= MAX_TEETH; teeth += 1) {
    const plateLength = teeth * TOOTH_PITCH_MM;
    const impressions = Math.floor(plateLength / (heightMm + range.min));
    if (impressions <= 0) continue;

    const spacing = (plateLength - impressions * heightMm) / impressions;
    if (spacing < range.min - EPSILON || spacing > range.max + EPSILON) continue;

    result.push({
      heightMm: round3(heightMm),
      teeth,
      impressions,
      spacingMm: round3(spacing),
      rolls: getCylinderRolls(teeth),
      plateLengthMm: round3(plateLength),
      unitHeightMm: round3(plateLength / impressions),
    });
  }

  return result;
}

/** Pick the candidate with the smallest spacing (least material waste). */
export function findBestCylinder(
  heightMm: number,
  range: BleedRange,
): CylinderInfo | undefined {
  const candidates = computeCylinderCandidates(heightMm, range);
  if (candidates.length === 0) return undefined;

  return candidates.reduce((best, current) =>
    current.spacingMm < best.spacingMm ? current : best,
  );
}

/** Compute rows for the cylinder calculator, optionally filtered by colour stations. */
export function computeCylinderTable(options: CylinderTableOptions): CylinderCandidate[] {
  const candidates = computeCylinderCandidates(options.heightMm, options);
  return options.minRolls
    ? candidates.filter((candidate) => (candidate.rolls ?? 0) >= options.minRolls!)
    : candidates;
}

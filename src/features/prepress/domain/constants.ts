import type {BleedMm, BleedRange, DirectionType} from './types';

export const MIN_TEETH = 60;
export const MAX_TEETH = 140;
/** One cylinder tooth pitch in millimetres. */
export const TOOTH_PITCH_MM = 3.175;

export const DEFAULT_BLEED_RANGE: BleedRange = {min: 0, max: 3.5};
export const DEFAULT_COMPOSE_BLEED: BleedMm = [3, 0, 1, 0];
export const MAX_COMPOSE_FILES = 6;
export const MAX_MULTIPLIER_RESULT = 320;

export const DIRECTION_LABELS: Record<DirectionType, string> = {
  top: '向上出纸',
  right: '向右出纸',
  bottom: '向下出纸',
  left: '向左出纸',
};

/** Existing cylinder inventory: tooth count and number of colour stations (根数). */
export const EXISTING_CYLINDERS: ReadonlyArray<{teeth: number; rolls: number}> = [
  {teeth: 64, rolls: 4},
  {teeth: 65, rolls: 4},
  {teeth: 66, rolls: 5},
  {teeth: 69, rolls: 5},
  {teeth: 71, rolls: 6},
  {teeth: 72, rolls: 1},
  {teeth: 73, rolls: 4},
  {teeth: 74, rolls: 4},
  {teeth: 75, rolls: 5},
  {teeth: 77, rolls: 5},
  {teeth: 78, rolls: 7},
  {teeth: 82, rolls: 4},
  {teeth: 83, rolls: 6},
  {teeth: 84, rolls: 4},
  {teeth: 85, rolls: 6},
  {teeth: 86, rolls: 6},
  {teeth: 87, rolls: 4},
  {teeth: 88, rolls: 4},
  {teeth: 89, rolls: 5},
  {teeth: 90, rolls: 5},
  {teeth: 92, rolls: 5},
  {teeth: 96, rolls: 4},
  {teeth: 97, rolls: 6},
  {teeth: 125, rolls: 6},
];

const CYLINDER_BY_TEETH = new Map(EXISTING_CYLINDERS.map((c) => [c.teeth, c.rolls]));

export function getCylinderRolls(teeth: number): number | undefined {
  return CYLINDER_BY_TEETH.get(teeth);
}

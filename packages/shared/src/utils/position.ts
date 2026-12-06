export const POSITION_GAP = 1000;
export const MIN_POSITION_GAP = 1e-6;

/** Position for an item inserted between `before` and `after` (either may be absent). */
export function calculatePosition(
   before: number | undefined,
   after: number | undefined,
): number {
   if (before === undefined)
      return after === undefined ? POSITION_GAP : after / 2;
   if (after === undefined) return before + POSITION_GAP;
   return (before + after) / 2;
}

/** True when float precision is nearly exhausted and the column should be re-spaced. */
export function needsRebalance(before: number, after: number): boolean {
   return Math.abs(after - before) < MIN_POSITION_GAP;
}

/**
 * rounding.ts
 *
 * Judgments use the rounded numbers on display, so that a verdict never
 * contradicts what the student can read.
 */

import { toFixedNumber } from "scenerystack/dot";

/** A time (s) as displayed. */
export function displayedTime(time: number): number {
  return toFixedNumber(time, 2);
}

/** How much greater a value is than a reference, in percent, as displayed. */
export function displayedPercentOver(value: number, reference: number): number {
  return toFixedNumber((value / reference - 1) * 100, 1);
}

/**
 * DescentPath.ts
 *
 * What a race needs to know about a track: how long it is, how long a bead takes,
 * and where the bead is at any time. Points are (x, depth) in meters.
 */

import type { Vector2 } from "scenerystack/dot";

export type DescentPath = {
  /** Length of the track (m). */
  readonly length: number;
  /** Time from release to finish (s). */
  readonly duration: number;
  /** Place of the bead (m) at a time since release (s). It waits at the finish. */
  positionAt(time: number): Vector2;
  /** Points to draw the track through. */
  readonly outline: readonly Vector2[];
};

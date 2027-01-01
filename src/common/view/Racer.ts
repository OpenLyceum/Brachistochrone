/**
 * Racer.ts
 *
 * One bead and its track, as every part of a screen shows it: same name, same color.
 */

import type { TReadOnlyProperty } from "scenerystack/axon";
import type { Color } from "scenerystack/scenery";
import type { DescentPath } from "../model/DescentPath.js";

export type Racer = {
  readonly name: TReadOnlyProperty<string>;
  readonly color: TReadOnlyProperty<Color>;
  readonly pathProperty: TReadOnlyProperty<DescentPath>;
  /** Time on each piece of the track (s). */
  readonly segmentTimesProperty: TReadOnlyProperty<readonly number[]>;
  readonly isShownProperty: TReadOnlyProperty<boolean>;
};

/**
 * trackTransform.ts
 *
 * Maps track positions (x, depth) in meters to the track window, which has the
 * same size and scale on every screen. Depth grows down the screen, as y does.
 */

import { Vector2 } from "scenerystack/dot";
import { ModelViewTransform2 } from "scenerystack/phetcommon";
import { PLAY_AREA_WIDTH, WINDOW_BOUNDS } from "../../BrachistochroneConstants.js";

const SCALE = PLAY_AREA_WIDTH / WINDOW_BOUNDS.width;

export const WINDOW_HEIGHT = WINDOW_BOUNDS.height * SCALE;

export const TRACK_TRANSFORM = ModelViewTransform2.createSinglePointScaleMapping(
  WINDOW_BOUNDS.leftTop,
  Vector2.ZERO,
  SCALE,
);

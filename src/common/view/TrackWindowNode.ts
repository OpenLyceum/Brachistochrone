/**
 * TrackWindowNode.ts
 *
 * The framed view that holds the tracks, with a one-meter grid and a dashed line
 * at the height of the start. Tracks are clipped to the frame. The points the
 * student drags are drawn over them, and the beads over everything.
 */

import { Shape } from "scenerystack/kite";
import { Circle, Node, Path, Rectangle } from "scenerystack/scenery";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { PLAY_AREA_WIDTH, WINDOW_BOUNDS } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import { createText } from "./createText.js";
import { TRACK_TRANSFORM, WINDOW_HEIGHT } from "./trackTransform.js";

function gridShape(): Shape {
  const shape = new Shape();
  for (let x = Math.ceil(WINDOW_BOUNDS.minX); x <= WINDOW_BOUNDS.maxX; x++) {
    shape.moveTo(x, WINDOW_BOUNDS.minY).lineTo(x, WINDOW_BOUNDS.maxY);
  }
  for (let depth = 1; depth <= WINDOW_BOUNDS.maxY; depth++) {
    shape.moveTo(WINDOW_BOUNDS.minX, depth).lineTo(WINDOW_BOUNDS.maxX, depth);
  }
  return shape.transformed(TRACK_TRANSFORM.getMatrix());
}

export class TrackWindowNode extends Node {
  /**
   * @param tracks - clipped to the window, back to front
   * @param handles - points the student moves
   * @param beads - drawn on top, but out of the way of the pointer
   */
  public constructor(tracks: Node[], handles: Node[], beads: Node[]) {
    const strings = StringManager.getInstance().getCommonStrings();
    const start = TRACK_TRANSFORM.modelToViewXY(0, 0);
    const startLevel = new Shape().moveTo(0, start.y).lineTo(PLAY_AREA_WIDTH, start.y);
    const startLabel = createText(strings.startStringProperty, 120);
    startLabel.left = 8;
    startLabel.bottom = start.y - 7;
    const scaleLabel = createText(strings.gridScaleStringProperty, 200);
    scaleLabel.localBoundsProperty.link(() => {
      scaleLabel.right = PLAY_AREA_WIDTH - 8;
      scaleLabel.bottom = start.y - 7;
    });
    super({
      children: [
        new Rectangle(0, 0, PLAY_AREA_WIDTH, WINDOW_HEIGHT, {
          fill: BrachistochroneColors.windowBackgroundColorProperty,
        }),
        new Node({
          clipArea: Shape.rect(0, 0, PLAY_AREA_WIDTH, WINDOW_HEIGHT),
          children: [
            new Path(gridShape(), { stroke: BrachistochroneColors.graphGridColorProperty }),
            new Path(startLevel, { stroke: BrachistochroneColors.graphAxisColorProperty, lineDash: [6, 5] }),
            startLabel,
            scaleLabel,
            ...tracks,
            new Circle(4, { translation: start, fill: BrachistochroneColors.textColorProperty }),
          ],
        }),
        new Rectangle(0, 0, PLAY_AREA_WIDTH, WINDOW_HEIGHT, {
          stroke: BrachistochroneColors.graphAxisColorProperty,
          pickable: false,
        }),
        ...handles,
        new Node({ children: beads, pickable: false }),
      ],
    });
  }
}

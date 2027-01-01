/**
 * trackNodes.ts
 *
 * A track drawn as a wire, the bead that slides along it, and the finish marker.
 */

import { Multilink, type TReadOnlyProperty } from "scenerystack/axon";
import { Shape } from "scenerystack/kite";
import { Circle, Path, type PathOptions } from "scenerystack/scenery";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import type { DescentPath } from "../model/DescentPath.js";
import type { Racer } from "./Racer.js";
import { TRACK_TRANSFORM } from "./trackTransform.js";

const BEAD_RADIUS = 8;
const FINISH_SIZE = 9;

export function createTrackNode(pathProperty: TReadOnlyProperty<DescentPath>, options: PathOptions): Path {
  const node = new Path(null, { lineWidth: 4, lineJoin: "round", lineCap: "round", ...options });
  pathProperty.link((path) => {
    const shape = new Shape();
    path.outline.forEach((point, i) => {
      const viewPoint = TRACK_TRANSFORM.modelToViewPosition(point);
      if (i === 0) {
        shape.moveToPoint(viewPoint);
      } else {
        shape.lineToPoint(viewPoint);
      }
    });
    node.shape = shape;
  });
  return node;
}

export function createBeadNode(
  pathProperty: TReadOnlyProperty<DescentPath>,
  timeProperty: TReadOnlyProperty<number>,
  fill: Racer["color"],
  visibleProperty: TReadOnlyProperty<boolean>,
): Circle {
  const bead = new Circle(BEAD_RADIUS, {
    fill,
    stroke: BrachistochroneColors.markerOutlineColorProperty,
    lineWidth: 2,
    visibleProperty,
  });
  Multilink.multilink([pathProperty, timeProperty], (path, time) => {
    bead.translation = TRACK_TRANSFORM.modelToViewPosition(path.positionAt(time));
  });
  return bead;
}

/** A square centered on its origin. */
export function createFinishMarker(): Path {
  return new Path(Shape.rect(-FINISH_SIZE, -FINISH_SIZE, 2 * FINISH_SIZE, 2 * FINISH_SIZE), {
    fill: BrachistochroneColors.finishColorProperty,
    stroke: BrachistochroneColors.markerOutlineColorProperty,
    lineWidth: 2,
  });
}

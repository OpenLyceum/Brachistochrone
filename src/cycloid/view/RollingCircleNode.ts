/**
 * RollingCircleNode.ts
 *
 * The circle that rolls along the underside of the start level. The end of its
 * spoke traces the fastest track and carries the bead.
 */

import { Multilink, type TReadOnlyProperty } from "scenerystack/axon";
import { Circle, Line, Node } from "scenerystack/scenery";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import type { CycloidDescent } from "../../common/model/CycloidDescent.js";
import { TRACK_TRANSFORM } from "../../common/view/trackTransform.js";

/** Lives as long as its screen, so it has no dispose. */
export class RollingCircleNode extends Node {
  public constructor(
    cycloidProperty: TReadOnlyProperty<CycloidDescent>,
    timeProperty: TReadOnlyProperty<number>,
    visibleProperty: TReadOnlyProperty<boolean>,
  ) {
    const stroke = { stroke: BrachistochroneColors.circleColorProperty, lineWidth: 2 };
    const circle = new Circle(1, stroke);
    const spoke = new Line(0, 0, 0, 0, stroke);
    const center = new Circle(3, { fill: BrachistochroneColors.circleColorProperty });
    super({ children: [circle, spoke, center], visibleProperty });
    Multilink.multilink([cycloidProperty, timeProperty], (cycloid, time) => {
      const { radius } = cycloid;
      const centerPoint = TRACK_TRANSFORM.modelToViewXY(radius * cycloid.angleAt(time), radius);
      circle.radius = TRACK_TRANSFORM.modelToViewDeltaX(radius);
      circle.translation = centerPoint;
      center.translation = centerPoint;
      spoke.setPoint1(centerPoint);
      spoke.setPoint2(TRACK_TRANSFORM.modelToViewPosition(cycloid.positionAt(time)));
    });
  }
}

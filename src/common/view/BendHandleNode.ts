/**
 * BendHandleNode.ts
 *
 * A grip that raises or lowers one bend of a track. To the keyboard and to
 * assistive technology it is a vertical slider: Up raises the bend.
 */

import {
  DynamicProperty,
  type NumberProperty,
  PatternStringProperty,
  Property,
  type TReadOnlyProperty,
} from "scenerystack/axon";
import { Range, toFixed, toFixedNumber } from "scenerystack/dot";
import { Orientation } from "scenerystack/phet-core";
import { StringUtils } from "scenerystack/phetcommon";
import { Circle, DragListener, Node, type NodeOptions } from "scenerystack/scenery";
import { AccessibleSlider, type AccessibleSliderOptions } from "scenerystack/sun";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { BEND_DEPTH_RANGE } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import { TRACK_TRANSFORM } from "./trackTransform.js";

const GRIP_RADIUS = 8;
/** Arrow-key, Shift and Page steps (m). */
const STEP = 0.05;
const FINE_STEP = 0.01;
const PAGE_STEP = 0.25;

/** Lives as long as its screen, so it has no dispose. */
export class BendHandleNode extends AccessibleSlider(Node, 0) {
  /**
   * @param depthProperty - depth of the bend below the start (m)
   * @param xProperty - horizontal place of the bend (m)
   * @param number - counted from the start, for its name
   * @param createResponse - what to say after a keyboard change
   */
  public constructor(
    depthProperty: NumberProperty,
    xProperty: TReadOnlyProperty<number>,
    number: number,
    createResponse: () => string,
  ) {
    const a11y = StringManager.getInstance().getCommonA11yStrings();
    // Height relative to the start, so that Up increases the slider's value.
    const heightProperty = new DynamicProperty<number, number, NumberProperty>(new Property(depthProperty), {
      bidirectional: true,
      map: (depth: number) => -depth,
      inverseMap: (height: number) => -height,
    });
    const options: AccessibleSliderOptions & NodeOptions = {
      valueProperty: heightProperty,
      enabledRangeProperty: new Property(new Range(-BEND_DEPTH_RANGE.max, -BEND_DEPTH_RANGE.min)),
      ariaOrientation: Orientation.VERTICAL,
      keyboardStep: STEP,
      shiftKeyboardStep: FINE_STEP,
      pageKeyboardStep: PAGE_STEP,
      // Steps added in floating point would otherwise drift off hundredths.
      pdomMapValue: (value: number) => toFixedNumber(value, 2),
      pdomCreateAriaValueText: (value: number | null) =>
        StringUtils.fillIn(a11y.depthPatternStringProperty.value, { depth: toFixed(-(value ?? 0), 2) }),
      pdomDependencies: [a11y.depthPatternStringProperty],
      pdomCreateContextResponseAlert: createResponse,
      accessibleName: new PatternStringProperty(a11y.bendNamePatternStringProperty, { number }),
      accessibleHelpText: a11y.bendHelpStringProperty,
      cursor: "ns-resize",
      children: [
        new Circle(GRIP_RADIUS, {
          // Hollow, so that it is not mistaken for the bead.
          fill: BrachistochroneColors.windowBackgroundColorProperty,
          stroke: BrachistochroneColors.trackBColorProperty,
          lineWidth: 3,
        }),
      ],
    };
    super(options);
    this.touchArea = this.localBounds.dilatedXY(6, 12);

    // Pointer-only: AccessibleSlider handles the keys.
    this.addInputListener(
      new DragListener({
        drag: (event, listener) => {
          const point = TRACK_TRANSFORM.viewToModelPosition(
            listener.currentTarget.globalToParentPoint(event.pointer.point),
          );
          depthProperty.value = toFixedNumber(BEND_DEPTH_RANGE.constrainValue(point.y), 2);
        },
      }),
    );
    depthProperty.link((depth) => {
      this.y = TRACK_TRANSFORM.modelToViewY(depth);
    });
    xProperty.link((x) => {
      this.x = TRACK_TRANSFORM.modelToViewX(x);
    });
  }
}

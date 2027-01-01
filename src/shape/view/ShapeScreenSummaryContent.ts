/**
 * ShapeScreenSummaryContent.ts
 *
 * Screen summary for Shape, with the present track compared with the ramp.
 */

import { DerivedProperty, PatternStringProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { ScreenSummaryContent } from "scenerystack/sim";
import type { PolylineDescent } from "../../common/model/PolylineDescent.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { ShapeModel } from "../model/ShapeModel.js";

export class ShapeScreenSummaryContent extends ScreenSummaryContent {
  public constructor(model: ShapeModel) {
    const a11y = StringManager.getInstance().getShapeA11yStrings();
    const measure = (trackProperty: TReadOnlyProperty<PolylineDescent>, select: "length" | "duration") =>
      new DerivedProperty([trackProperty], (track) => toFixed(track[select], 2));
    super({
      playAreaContent: a11y.screenSummary.playAreaStringProperty,
      controlAreaContent: a11y.screenSummary.controlAreaStringProperty,
      currentDetailsContent: new PatternStringProperty(a11y.currentDetailsPatternStringProperty, {
        length: measure(model.trackProperty, "length"),
        time: measure(model.trackProperty, "duration"),
        rampLength: measure(model.rampProperty, "length"),
        rampTime: measure(model.rampProperty, "duration"),
        depths: new DerivedProperty([model.trackProperty], ({ outline }) =>
          outline
            .slice(1, -1)
            .map((point) => toFixed(point.y, 2))
            .join("; "),
        ),
        count: new DerivedProperty([model.logProperty], (log) => log.length),
      }),
      interactionHintContent: a11y.screenSummary.interactionHintStringProperty,
    });
  }
}

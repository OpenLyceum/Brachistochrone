/**
 * RaceScreenSummaryContent.ts
 *
 * Screen summary for Race. The result is given only once the last bead arrives.
 */

import { DerivedProperty, PatternStringProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed, type Vector2 } from "scenerystack/dot";
import { ScreenSummaryContent } from "scenerystack/sim";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceModel } from "../model/RaceModel.js";
import { createVerdictProperty } from "./raceDescriptions.js";

export class RaceScreenSummaryContent extends ScreenSummaryContent {
  public constructor(model: RaceModel) {
    const a11y = StringManager.getInstance().getRaceA11yStrings();
    const coordinate = (property: TReadOnlyProperty<Vector2>, axis: "x" | "y") =>
      new DerivedProperty([property], (point) => toFixed(point[axis], 2));
    super({
      playAreaContent: a11y.screenSummary.playAreaStringProperty,
      controlAreaContent: a11y.screenSummary.controlAreaStringProperty,
      currentDetailsContent: new PatternStringProperty(a11y.currentDetailsPatternStringProperty, {
        xA: coordinate(model.bendAProperty, "x"),
        depthA: coordinate(model.bendAProperty, "y"),
        lengthA: new DerivedProperty([model.trackAProperty], (track) => toFixed(track.length, 2)),
        xB: coordinate(model.bendBProperty, "x"),
        depthB: coordinate(model.bendBProperty, "y"),
        lengthB: new DerivedProperty([model.trackBProperty], (track) => toFixed(track.length, 2)),
        race: new DerivedProperty(
          [
            model.clock.hasStartedProperty,
            model.clock.isOverProperty,
            createVerdictProperty(model),
            a11y.waitingStringProperty,
            a11y.runningStringProperty,
          ],
          (hasStarted, isOver, verdict, waiting, running) => (isOver ? verdict : hasStarted ? running : waiting),
        ),
      }),
      interactionHintContent: a11y.screenSummary.interactionHintStringProperty,
    });
  }
}

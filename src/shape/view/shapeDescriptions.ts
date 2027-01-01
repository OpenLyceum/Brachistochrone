/**
 * shapeDescriptions.ts
 *
 * Localized feedback on the track, measured against the submitted goal.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { displayedTime } from "../../common/model/rounding.js";
import { formatSigned } from "../../common/view/formatSigned.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { ShapeModel } from "../model/ShapeModel.js";

/** Feedback on the submitted goal, or an empty string before checking. */
export function createVerdictProperty(model: ShapeModel): TReadOnlyProperty<string> {
  const strings = StringManager.getInstance().getShapeStrings();
  return new DerivedProperty(
    [
      model.goalCheck.submittedProperty,
      model.isGoalMetProperty,
      model.trackProperty,
      model.rampProperty,
      model.percentLongerProperty,
      model.percentOverFastestProperty,
      strings.correctBreakEvenPatternStringProperty,
      strings.correctLongerFasterPatternStringProperty,
      strings.correctNearFastestPatternStringProperty,
      strings.incorrectRampPatternStringProperty,
      strings.incorrectFastestPatternStringProperty,
    ],
    (
      goal,
      isMet,
      track,
      ramp,
      percentLonger,
      percentOver,
      breakEven,
      longerFaster,
      nearFastest,
      incorrectRamp,
      incorrectFastest,
    ) => {
      if (goal === null) {
        return "";
      }
      const correct = { breakEven, longerFaster, nearFastest }[goal];
      const incorrect = goal === "nearFastest" ? incorrectFastest : incorrectRamp;
      return StringUtils.fillIn(isMet ? correct : incorrect, {
        percent: formatSigned(goal === "nearFastest" ? percentOver : percentLonger, 1),
        extra: toFixed(track.length - ramp.length, 2),
        saved: toFixed(displayedTime(ramp.duration) - displayedTime(track.duration), 2),
        time: toFixed(track.duration, 2),
        rampTime: toFixed(ramp.duration, 2),
      });
    },
  );
}

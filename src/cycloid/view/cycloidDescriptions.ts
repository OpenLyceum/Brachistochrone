/**
 * cycloidDescriptions.ts
 *
 * Localized text about the fastest track. None of it reveals anything while that
 * track is hidden.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { formatSigned } from "../../common/view/formatSigned.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { CycloidModel } from "../model/CycloidModel.js";

/** Feedback on the submitted prediction, or an empty string before checking. */
export function createVerdictProperty(model: CycloidModel): TReadOnlyProperty<string> {
  const strings = StringManager.getInstance().getCycloidStrings();
  const common = StringManager.getInstance().getCommonStrings();
  return new DerivedProperty(
    [
      model.prediction.submittedProperty,
      model.courseProperty,
      model.ratioProperty,
      common.correctStringProperty,
      common.incorrectStringProperty,
      strings.explainDownPatternStringProperty,
      strings.explainBelowPatternStringProperty,
      strings.explainLevelPatternStringProperty,
    ],
    (submitted, course, ratio, correct, incorrect, down, below, level) =>
      submitted === null
        ? ""
        : `${submitted === course ? correct : incorrect} ${StringUtils.fillIn({ down, below, level }[course], {
            ratio: toFixed(ratio, 2),
          })}`,
  );
}

/** How the student's track compares with the fastest, or a note that the fastest is hidden. */
export function createComparisonProperty(model: CycloidModel): TReadOnlyProperty<string> {
  const strings = StringManager.getInstance().getCycloidStrings();
  return new DerivedProperty(
    [
      model.isFastestShownProperty,
      model.percentOverFastestProperty,
      strings.comparisonPatternStringProperty,
      strings.hiddenStringProperty,
    ],
    (isShown, percent, pattern, hidden) =>
      isShown ? StringUtils.fillIn(pattern, { percent: formatSigned(percent, 1) }) : hidden,
  );
}

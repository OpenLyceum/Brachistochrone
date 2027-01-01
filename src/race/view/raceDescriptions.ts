/**
 * raceDescriptions.ts
 *
 * Localized text about the race, shared by the panel, the spoken responses and
 * the screen summary.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import type { PolylineDescent } from "../../common/model/PolylineDescent.js";
import { displayedTime } from "../../common/model/rounding.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceModel } from "../model/RaceModel.js";

const averageSpeed = (track: PolylineDescent) => toFixed(track.length / track.duration, 2);

/** The result of the race and feedback on the prediction, or an empty string until the last bead arrives. */
export function createVerdictProperty(model: RaceModel): TReadOnlyProperty<string> {
  const strings = StringManager.getInstance().getRaceStrings();
  const common = StringManager.getInstance().getCommonStrings();
  return new DerivedProperty(
    [
      model.prediction.submittedProperty,
      model.clock.isOverProperty,
      model.outcomeProperty,
      model.trackAProperty,
      model.trackBProperty,
      common.trackAStringProperty,
      common.trackBStringProperty,
      common.correctStringProperty,
      common.incorrectStringProperty,
      strings.winnerLongerPatternStringProperty,
      strings.winnerShorterPatternStringProperty,
      strings.winnerSameLengthPatternStringProperty,
      strings.tiePatternStringProperty,
    ],
    (submitted, isOver, outcome, a, b, nameA, nameB, correct, incorrect, longer, shorter, sameLength, tie) => {
      if (submitted === null || !isOver) {
        return "";
      }
      const opening = submitted === outcome ? correct : incorrect;
      if (outcome === "tie") {
        return `${opening} ${StringUtils.fillIn(tie, { time: toFixed(a.duration, 2) })}`;
      }
      const [winner, loser] = outcome === "a" ? [a, b] : [b, a];
      const extraLength = displayedTime(winner.length) - displayedTime(loser.length);
      const pattern = extraLength > 0 ? longer : extraLength < 0 ? shorter : sameLength;
      const result = StringUtils.fillIn(pattern, {
        winner: outcome === "a" ? nameA : nameB,
        margin: toFixed(displayedTime(loser.duration) - displayedTime(winner.duration), 2),
        difference: toFixed(Math.abs(extraLength), 2),
        winnerSpeed: averageSpeed(winner),
        loserSpeed: averageSpeed(loser),
      });
      return `${opening} ${result}`;
    },
  );
}

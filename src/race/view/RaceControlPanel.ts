/**
 * RaceControlPanel.ts
 *
 * Lengths and times of the two tracks, the prediction, and the result.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import type { Node } from "scenerystack/scenery";
import { CONTROL_PANEL_WIDTH } from "../../BrachistochroneConstants.js";
import { BrachistochronePanel } from "../../common/BrachistochronePanel.js";
import { createStatusText } from "../../common/view/createScreenControls.js";
import { createVerdictText } from "../../common/view/createVerdictText.js";
import { createHeading, createRadioGroup, panelColumn } from "../../common/view/panelControls.js";
import type { Racer } from "../../common/view/Racer.js";
import { RacerTableNode } from "../../common/view/RacerTableNode.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceModel, RaceOutcome } from "../model/RaceModel.js";

export class RaceControlPanel extends BrachistochronePanel {
  /** Focusable controls in traversal order. */
  public readonly focusOrder: Node[];

  public constructor(model: RaceModel, racers: readonly Racer[], verdictProperty: TReadOnlyProperty<string>) {
    const strings = StringManager.getInstance().getRaceStrings();
    const common = StringManager.getInstance().getCommonStrings();
    const a11y = StringManager.getInstance().getRaceA11yStrings();
    const predictionGroup = createRadioGroup<RaceOutcome>(
      model.prediction.choiceProperty,
      [
        { value: "a", label: common.trackAStringProperty },
        { value: "b", label: common.trackBStringProperty },
        { value: "tie", label: strings.tieStringProperty },
      ],
      strings.questionStringProperty,
      a11y.controls.questionHelpStringProperty,
    );
    super(
      panelColumn([
        new RacerTableNode(racers, model.clock.isOverProperty),
        createHeading(strings.questionStringProperty),
        predictionGroup,
        createStatusText(strings.instructionsStringProperty, CONTROL_PANEL_WIDTH - 24, 70),
        createVerdictText(
          verdictProperty,
          new DerivedProperty(
            [model.prediction.submittedProperty, model.outcomeProperty],
            (submitted, outcome) => submitted === outcome,
          ),
        ),
      ]),
      { minWidth: CONTROL_PANEL_WIDTH, maxWidth: CONTROL_PANEL_WIDTH },
    );
    this.focusOrder = [predictionGroup];
  }
}

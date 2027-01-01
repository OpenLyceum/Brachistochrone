/**
 * ShapeControlPanel.ts
 *
 * Length and time of the track and the ramp, a goal to check, and a log.
 */

import { BooleanProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { HBox, type Node } from "scenerystack/scenery";
import { CONTROL_PANEL_WIDTH } from "../../BrachistochroneConstants.js";
import { BrachistochronePanel } from "../../common/BrachistochronePanel.js";
import { createPredictionControls } from "../../common/view/createPredictionControls.js";
import { createPushButton } from "../../common/view/createPushButton.js";
import { panelColumn } from "../../common/view/panelControls.js";
import type { Racer } from "../../common/view/Racer.js";
import { RacerTableNode } from "../../common/view/RacerTableNode.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { ShapeGoal, ShapeModel } from "../model/ShapeModel.js";
import { createVerdictProperty } from "./shapeDescriptions.js";
import { TrackLogNode } from "./TrackLogNode.js";

const LOG_BUTTON_TEXT_WIDTH = 78;

export class ShapeControlPanel extends BrachistochronePanel {
  /** Focusable controls in traversal order. */
  public readonly focusOrder: Node[];

  public constructor(model: ShapeModel, racers: readonly Racer[]) {
    const strings = StringManager.getInstance().getShapeStrings();
    const a11y = StringManager.getInstance().getShapeA11yStrings();

    const goal = createPredictionControls<ShapeGoal>({
      prediction: model.goalCheck,
      question: strings.goalHeadingStringProperty,
      choices: [
        { value: "breakEven", label: strings.goalBreakEvenStringProperty },
        { value: "longerFaster", label: strings.goalLongerFasterStringProperty },
        { value: "nearFastest", label: strings.goalNearFastestStringProperty },
      ],
      helpText: a11y.controls.goalHelpStringProperty,
      checkHelpText: a11y.controls.checkHelpStringProperty,
      verdictProperty: createVerdictProperty(model),
      isCorrectProperty: model.isGoalMetProperty,
    });

    const recordButton = createPushButton(
      strings.recordStringProperty,
      a11y.controls.recordHelpStringProperty,
      () => {
        const entry = model.record();
        recordButton.addAccessibleContextResponse(
          entry
            ? StringUtils.fillIn(a11y.responses.recordedPatternStringProperty.value, {
                number: entry.number,
                length: toFixed(entry.track.length, 2),
                time: toFixed(entry.track.duration, 2),
              })
            : a11y.responses.alreadyRecordedStringProperty.value,
        );
      },
      LOG_BUTTON_TEXT_WIDTH,
    );
    const clearButton = createPushButton(
      strings.clearStringProperty,
      a11y.controls.clearHelpStringProperty,
      () => {
        const isEmpty = model.logProperty.value.length === 0;
        model.logProperty.reset();
        clearButton.addAccessibleContextResponse(
          isEmpty ? a11y.responses.nothingToClearStringProperty.value : a11y.responses.clearedStringProperty.value,
        );
      },
      LOG_BUTTON_TEXT_WIDTH,
    );

    super(
      panelColumn([
        new RacerTableNode(racers, new BooleanProperty(true)),
        ...goal.rows,
        new HBox({ spacing: 8, children: [recordButton, clearButton] }),
        new TrackLogNode(model),
      ]),
      { minWidth: CONTROL_PANEL_WIDTH, maxWidth: CONTROL_PANEL_WIDTH },
    );
    this.focusOrder = [...goal.focusOrder, recordButton, clearButton];
  }
}

/**
 * CycloidControlPanel.ts
 *
 * Length and time of the tracks, a prediction about the fastest one, and what to draw.
 */

import { BooleanProperty, DerivedProperty, PatternStringProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import type { Node } from "scenerystack/scenery";
import { CONTROL_PANEL_WIDTH } from "../../BrachistochroneConstants.js";
import { BrachistochronePanel } from "../../common/BrachistochronePanel.js";
import { createPredictionControls } from "../../common/view/createPredictionControls.js";
import { createStatusText } from "../../common/view/createScreenControls.js";
import { createText } from "../../common/view/createText.js";
import { createCheckbox, panelColumn } from "../../common/view/panelControls.js";
import type { Racer } from "../../common/view/Racer.js";
import { RacerTableNode } from "../../common/view/RacerTableNode.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { CycloidModel, FastestCourse } from "../model/CycloidModel.js";
import { createComparisonProperty, createVerdictProperty } from "./cycloidDescriptions.js";

const TEXT_WIDTH = CONTROL_PANEL_WIDTH - 24;

export class CycloidControlPanel extends BrachistochronePanel {
  /** Focusable controls in traversal order. */
  public readonly focusOrder: Node[];

  public constructor(model: CycloidModel, racers: readonly Racer[]) {
    const strings = StringManager.getInstance().getCycloidStrings();
    const a11y = StringManager.getInstance().getCycloidA11yStrings();

    const prediction = createPredictionControls<FastestCourse>({
      prediction: model.prediction,
      question: strings.questionStringProperty,
      choices: [
        { value: "down", label: strings.downStringProperty },
        { value: "below", label: strings.belowStringProperty },
        { value: "level", label: strings.levelStringProperty },
      ],
      helpText: a11y.controls.questionHelpStringProperty,
      checkHelpText: a11y.controls.checkHelpStringProperty,
      verdictProperty: createVerdictProperty(model),
      isCorrectProperty: new DerivedProperty(
        [model.prediction.submittedProperty, model.courseProperty],
        (submitted, course) => submitted === course,
      ),
    });
    const showFastestCheckbox = createCheckbox(
      model.alwaysShowFastestProperty,
      strings.alwaysShowFastestStringProperty,
      a11y.controls.alwaysShowFastestHelpStringProperty,
    );
    const showCircleCheckbox = createCheckbox(
      model.showCircleProperty,
      strings.showCircleStringProperty,
      a11y.controls.showCircleHelpStringProperty,
    );

    super(
      panelColumn([
        new RacerTableNode(racers, new BooleanProperty(true)),
        createStatusText(createComparisonProperty(model), TEXT_WIDTH, 54),
        createText(
          new PatternStringProperty(strings.ratioPatternStringProperty, {
            ratio: new DerivedProperty([model.ratioProperty], (ratio) => toFixed(ratio, 2)),
          }),
          TEXT_WIDTH,
        ),
        ...prediction.rows,
        showFastestCheckbox,
        showCircleCheckbox,
      ]),
      { minWidth: CONTROL_PANEL_WIDTH, maxWidth: CONTROL_PANEL_WIDTH },
    );
    this.focusOrder = [...prediction.focusOrder, showFastestCheckbox, showCircleCheckbox];
  }
}

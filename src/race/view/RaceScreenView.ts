/**
 * RaceScreenView.ts
 *
 * Two tracks, each with a bend to drag, and the race between their beads.
 */

import { BooleanProperty, DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed, type Vector2Property } from "scenerystack/dot";
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import { StringUtils } from "scenerystack/phetcommon";
import { Circle, Node, Text } from "scenerystack/scenery";
import type { ScreenViewOptions } from "scenerystack/sim";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { FINISH_DEFAULT, FONTS, RACE_BEND_BOUNDS } from "../../BrachistochroneConstants.js";
import type { PolylineDescent } from "../../common/model/PolylineDescent.js";
import { DragPointNode } from "../../common/view/DragPointNode.js";
import type { Racer } from "../../common/view/Racer.js";
import { TrackScreenView } from "../../common/view/TrackScreenView.js";
import { createFinishMarker, createTrackNode } from "../../common/view/trackNodes.js";
import { TRACK_TRANSFORM } from "../../common/view/trackTransform.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceModel } from "../model/RaceModel.js";
import { RaceControlPanel } from "./RaceControlPanel.js";
import { RaceScreenSummaryContent } from "./RaceScreenSummaryContent.js";
import { createVerdictProperty } from "./raceDescriptions.js";

const BEND_RADIUS = 11;

/** A circle with the letter of its track. The letter is a symbol, the same in every language. */
function createBendMarker(letter: string, fill: Racer["color"]): Node {
  const circle = new Circle(BEND_RADIUS, {
    fill,
    stroke: BrachistochroneColors.markerOutlineColorProperty,
    lineWidth: 2,
  });
  const label = new Text(letter, {
    font: FONTS.TITLE,
    fill: BrachistochroneColors.markerLabelColorProperty,
    center: circle.center,
  });
  return new Node({ children: [circle, label] });
}

export type RaceScreenViewOptions = ScreenViewOptions;

export class RaceScreenView extends TrackScreenView {
  public constructor(model: RaceModel, providedOptions?: RaceScreenViewOptions) {
    const strings = StringManager.getInstance().getRaceStrings();
    const common = StringManager.getInstance().getCommonStrings();
    const a11y = StringManager.getInstance().getRaceA11yStrings();

    const createRacer = (
      name: TReadOnlyProperty<string>,
      color: Racer["color"],
      pathProperty: TReadOnlyProperty<PolylineDescent>,
    ): Racer => ({
      name,
      color,
      pathProperty,
      segmentTimesProperty: new DerivedProperty([pathProperty], (track) => track.segmentTimes),
      isShownProperty: new BooleanProperty(true),
    });
    const racerA = createRacer(
      common.trackAStringProperty,
      BrachistochroneColors.trackAColorProperty,
      model.trackAProperty,
    );
    const racerB = createRacer(
      common.trackBStringProperty,
      BrachistochroneColors.trackBColorProperty,
      model.trackBProperty,
    );

    const createBend = (
      letter: string,
      racer: Racer,
      positionProperty: Vector2Property,
      accessibleName: TReadOnlyProperty<string>,
    ) =>
      new DragPointNode({
        positionProperty,
        bounds: RACE_BEND_BOUNDS,
        marker: createBendMarker(letter, racer.color),
        accessibleName,
        helpText: a11y.controls.bendHelpStringProperty,
        createMovedResponse: () =>
          StringUtils.fillIn(a11y.responses.bendMovedPatternStringProperty.value, {
            x: toFixed(positionProperty.value.x, 2),
            depth: toFixed(positionProperty.value.y, 2),
            length: toFixed(racer.pathProperty.value.length, 2),
          }),
      });

    const finish = createFinishMarker();
    finish.translation = TRACK_TRANSFORM.modelToViewPosition(FINISH_DEFAULT);
    const verdictProperty = createVerdictProperty(model);

    super(
      model,
      {
        title: strings.viewTitleStringProperty,
        racers: [racerA, racerB],
        tracks: [
          createTrackNode(model.trackAProperty, { stroke: racerA.color }),
          createTrackNode(model.trackBProperty, { stroke: racerB.color }),
          finish,
        ],
        handles: [
          createBend("A", racerA, model.bendAProperty, a11y.controls.bendAStringProperty),
          createBend("B", racerB, model.bendBProperty, a11y.controls.bendBStringProperty),
        ],
        growBarsWithRace: true,
        createFinishedResponse: () => verdictProperty.value,
        controlPanel: new RaceControlPanel(model, [racerA, racerB], verdictProperty),
      },
      optionize<RaceScreenViewOptions, EmptySelfOptions, ScreenViewOptions>()(
        { screenSummaryContent: new RaceScreenSummaryContent(model) },
        providedOptions,
      ),
    );
  }
}

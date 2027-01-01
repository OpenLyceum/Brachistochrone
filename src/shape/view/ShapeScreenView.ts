/**
 * ShapeScreenView.ts
 *
 * A track with five bends to raise and lower, racing a straight ramp.
 */

import { BooleanProperty, DerivedProperty, Property } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import { StringUtils } from "scenerystack/phetcommon";
import type { ScreenViewOptions } from "scenerystack/sim";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { FINISH_DEFAULT } from "../../BrachistochroneConstants.js";
import { bendPositions } from "../../common/model/PolylineDescent.js";
import { BendHandleNode } from "../../common/view/BendHandleNode.js";
import type { Racer } from "../../common/view/Racer.js";
import { TrackScreenView } from "../../common/view/TrackScreenView.js";
import { createFinishMarker, createTrackNode } from "../../common/view/trackNodes.js";
import { TRACK_TRANSFORM } from "../../common/view/trackTransform.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { ShapeModel } from "../model/ShapeModel.js";
import { ShapeControlPanel } from "./ShapeControlPanel.js";
import { ShapeScreenSummaryContent } from "./ShapeScreenSummaryContent.js";

export type ShapeScreenViewOptions = ScreenViewOptions;

export class ShapeScreenView extends TrackScreenView {
  public constructor(model: ShapeModel, providedOptions?: ShapeScreenViewOptions) {
    const strings = StringManager.getInstance().getShapeStrings();
    const common = StringManager.getInstance().getCommonStrings();
    const a11y = StringManager.getInstance().getCommonA11yStrings();

    const ramp: Racer = {
      name: common.rampStringProperty,
      color: BrachistochroneColors.rampColorProperty,
      pathProperty: model.rampProperty,
      segmentTimesProperty: new DerivedProperty([model.rampProperty], (track) => track.segmentTimes),
      isShownProperty: new BooleanProperty(true),
    };
    const yours: Racer = {
      name: common.yourTrackStringProperty,
      color: BrachistochroneColors.trackBColorProperty,
      pathProperty: model.trackProperty,
      segmentTimesProperty: new DerivedProperty([model.trackProperty], (track) => track.segmentTimes),
      isShownProperty: new BooleanProperty(true),
    };

    // The latest recorded track stays visible, to compare shapes with.
    const recorded = createTrackNode(
      new DerivedProperty([model.logProperty, model.trackProperty], (log, track) => log.at(-1)?.track ?? track),
      { stroke: BrachistochroneColors.recordedTrackColorProperty, lineWidth: 2, lineDash: [5, 5] },
    );
    const finish = createFinishMarker();
    finish.translation = TRACK_TRANSFORM.modelToViewPosition(FINISH_DEFAULT);

    const timeResponse = (time: number) =>
      StringUtils.fillIn(a11y.trackTimePatternStringProperty.value, { time: toFixed(time, 2) });

    super(
      model,
      {
        title: strings.viewTitleStringProperty,
        racers: [ramp, yours],
        tracks: [
          recorded,
          createTrackNode(model.rampProperty, { stroke: ramp.color, lineWidth: 2 }),
          createTrackNode(model.trackProperty, { stroke: yours.color }),
          finish,
        ],
        handles: bendPositions(FINISH_DEFAULT).map((x, i) => {
          const depthProperty = model.depthProperties[i];
          if (!depthProperty) {
            throw new Error("Every bend needs a depth");
          }
          return new BendHandleNode(depthProperty, new Property(x), i + 1, () =>
            timeResponse(model.trackProperty.value.duration),
          );
        }),
        growBarsWithRace: false,
        createFinishedResponse: () =>
          StringUtils.fillIn(a11y.finishedPatternStringProperty.value, {
            firstName: ramp.name.value,
            firstTime: toFixed(model.rampProperty.value.duration, 2),
            secondName: yours.name.value,
            secondTime: toFixed(model.trackProperty.value.duration, 2),
          }),
        controlPanel: new ShapeControlPanel(model, [ramp, yours]),
      },
      optionize<ShapeScreenViewOptions, EmptySelfOptions, ScreenViewOptions>()(
        { screenSummaryContent: new ShapeScreenSummaryContent(model) },
        providedOptions,
      ),
    );
  }
}

/**
 * CycloidScreenView.ts
 *
 * A movable finish, the fastest track to it with the circle that traces it, and
 * the student's own track to race against it.
 */

import { BooleanProperty, DerivedProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import { StringUtils } from "scenerystack/phetcommon";
import type { ScreenViewOptions } from "scenerystack/sim";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { FINISH_BOUNDS } from "../../BrachistochroneConstants.js";
import { bendPositions } from "../../common/model/PolylineDescent.js";
import { BendHandleNode } from "../../common/view/BendHandleNode.js";
import { DragPointNode } from "../../common/view/DragPointNode.js";
import type { Racer } from "../../common/view/Racer.js";
import { TrackScreenView } from "../../common/view/TrackScreenView.js";
import { createFinishMarker, createTrackNode } from "../../common/view/trackNodes.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { CycloidModel } from "../model/CycloidModel.js";
import { CycloidControlPanel } from "./CycloidControlPanel.js";
import { CycloidScreenSummaryContent } from "./CycloidScreenSummaryContent.js";
import { RollingCircleNode } from "./RollingCircleNode.js";

export type CycloidScreenViewOptions = ScreenViewOptions;

export class CycloidScreenView extends TrackScreenView {
  public constructor(model: CycloidModel, providedOptions?: CycloidScreenViewOptions) {
    const strings = StringManager.getInstance().getCycloidStrings();
    const common = StringManager.getInstance().getCommonStrings();
    const commonA11y = StringManager.getInstance().getCommonA11yStrings();
    const a11y = StringManager.getInstance().getCycloidA11yStrings();

    const yours: Racer = {
      name: common.yourTrackStringProperty,
      color: BrachistochroneColors.trackBColorProperty,
      pathProperty: model.trackProperty,
      segmentTimesProperty: new DerivedProperty([model.trackProperty], (track) => track.segmentTimes),
      isShownProperty: new BooleanProperty(true),
    };
    const fastest: Racer = {
      name: common.fastestStringProperty,
      color: BrachistochroneColors.fastestColorProperty,
      pathProperty: model.fastestProperty,
      // Divided at the same places as the student's track, so that the bars can be compared piece by piece.
      segmentTimesProperty: new DerivedProperty([model.fastestProperty, model.finishProperty], (cycloid, finish) =>
        cycloid.timesBetween(bendPositions(finish)),
      ),
      isShownProperty: model.isFastestShownProperty,
    };

    const trackTimeResponse = () =>
      StringUtils.fillIn(commonA11y.trackTimePatternStringProperty.value, {
        time: toFixed(model.trackProperty.value.duration, 2),
      });
    const bends = model.depthProperties.map(
      (depthProperty, i) =>
        new BendHandleNode(
          depthProperty,
          new DerivedProperty([model.finishProperty], (finish) => bendPositions(finish)[i] ?? 0),
          i + 1,
          trackTimeResponse,
        ),
    );
    const finishHandle = new DragPointNode({
      positionProperty: model.finishProperty,
      bounds: FINISH_BOUNDS,
      marker: createFinishMarker(),
      accessibleName: a11y.controls.finishStringProperty,
      helpText: a11y.controls.finishHelpStringProperty,
      createMovedResponse: () =>
        StringUtils.fillIn(a11y.responses.finishMovedPatternStringProperty.value, {
          x: toFixed(model.finishProperty.value.x, 2),
          depth: toFixed(model.finishProperty.value.y, 2),
        }),
    });

    super(
      model,
      {
        title: strings.viewTitleStringProperty,
        racers: [yours, fastest],
        tracks: [
          new RollingCircleNode(
            model.fastestProperty,
            model.clock.timer.timeProperty,
            DerivedProperty.and([model.isFastestShownProperty, model.showCircleProperty]),
          ),
          createTrackNode(model.fastestProperty, {
            stroke: fastest.color,
            visibleProperty: model.isFastestShownProperty,
          }),
          createTrackNode(model.trackProperty, { stroke: yours.color }),
        ],
        handles: [finishHandle, ...bends],
        growBarsWithRace: false,
        createFinishedResponse: () =>
          model.isFastestShownProperty.value
            ? StringUtils.fillIn(commonA11y.finishedPatternStringProperty.value, {
                firstName: yours.name.value,
                firstTime: toFixed(model.trackProperty.value.duration, 2),
                secondName: fastest.name.value,
                secondTime: toFixed(model.fastestProperty.value.duration, 2),
              })
            : trackTimeResponse(),
        controlPanel: new CycloidControlPanel(model, [yours, fastest]),
      },
      optionize<CycloidScreenViewOptions, EmptySelfOptions, ScreenViewOptions>()(
        { screenSummaryContent: new CycloidScreenSummaryContent(model) },
        providedOptions,
      ),
    );
  }
}

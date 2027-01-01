/**
 * CycloidScreenSummaryContent.ts
 *
 * Screen summary for Cycloid. The fastest track is described only while it is shown.
 */

import { DerivedProperty, PatternStringProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { ScreenSummaryContent } from "scenerystack/sim";
import { StringManager } from "../../i18n/StringManager.js";
import type { CycloidModel } from "../model/CycloidModel.js";

export class CycloidScreenSummaryContent extends ScreenSummaryContent {
  public constructor(model: CycloidModel) {
    const a11y = StringManager.getInstance().getCycloidA11yStrings();
    const strings = StringManager.getInstance().getCycloidStrings();
    super({
      playAreaContent: a11y.screenSummary.playAreaStringProperty,
      controlAreaContent: a11y.screenSummary.controlAreaStringProperty,
      currentDetailsContent: new PatternStringProperty(a11y.currentDetailsPatternStringProperty, {
        x: new DerivedProperty([model.finishProperty], (finish) => toFixed(finish.x, 2)),
        depth: new DerivedProperty([model.finishProperty], (finish) => toFixed(finish.y, 2)),
        time: new DerivedProperty([model.trackProperty], (track) => toFixed(track.duration, 2)),
        fastest: new DerivedProperty(
          [
            model.isFastestShownProperty,
            model.fastestProperty,
            a11y.fastestPatternStringProperty,
            strings.hiddenStringProperty,
          ],
          (isShown, fastest, pattern, hidden) =>
            isShown
              ? StringUtils.fillIn(pattern, {
                  time: toFixed(fastest.duration, 2),
                  lowest: toFixed(Math.max(...fastest.outline.map((point) => point.y)), 2),
                })
              : hidden,
        ),
      }),
      interactionHintContent: a11y.screenSummary.interactionHintStringProperty,
    });
  }
}

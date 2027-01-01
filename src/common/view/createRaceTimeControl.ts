/**
 * createRaceTimeControl.ts
 *
 * Play, pause, step and slow-motion controls for a race. They say where the
 * beads are after each step, and the result when the last bead arrives.
 */

import { toFixed } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { TimeControlNode } from "scenerystack/scenery-phet";
import { STEP_BUTTON_TIME } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import {
  FLAT_PLAY_PAUSE_STEP_BUTTON_OPTIONS,
  TIME_CONTROL_SPEED_RADIO_OPTIONS,
} from "../BrachistochroneButtonOptions.js";
import type { RaceClock } from "../model/RaceClock.js";
import type { Racer } from "./Racer.js";

export function createRaceTimeControl(
  clock: RaceClock,
  racers: readonly Racer[],
  createFinishedResponse: () => string,
): TimeControlNode {
  const a11y = StringManager.getInstance().getCommonA11yStrings();
  const step = (elapsed: number) => {
    const wasOver = clock.isOverProperty.value;
    clock.advance(elapsed);
    if (clock.isOverProperty.value) {
      // finishedEmitter announces the arrival itself; a press after that repeats the result.
      if (wasOver) {
        timeControl.addAccessibleContextResponse(createFinishedResponse());
      }
      return;
    }
    const time = clock.timer.timeProperty.value;
    const places = racers
      .filter((racer) => racer.isShownProperty.value)
      .map((racer) =>
        StringUtils.fillIn(a11y.beadPlacePatternStringProperty.value, {
          name: racer.name.value,
          x: toFixed(racer.pathProperty.value.positionAt(time).x, 2),
        }),
      );
    timeControl.addAccessibleContextResponse(
      [StringUtils.fillIn(a11y.timePatternStringProperty.value, { time: toFixed(time, 2) }), ...places].join(" "),
    );
  };
  const timeControl = new TimeControlNode(clock.timer.isPlayingProperty, {
    ...TIME_CONTROL_SPEED_RADIO_OPTIONS,
    timeSpeedProperty: clock.timer.timeSpeedProperty,
    timeSpeeds: [...clock.timer.timeSpeeds],
    playPauseStepButtonOptions: {
      ...FLAT_PLAY_PAUSE_STEP_BUTTON_OPTIONS,
      includeStepBackwardButton: true,
      stepBackwardButtonOptions: {
        ...FLAT_PLAY_PAUSE_STEP_BUTTON_OPTIONS.stepBackwardButtonOptions,
        accessibleName: a11y.stepBackStringProperty,
        listener: () => step(-STEP_BUTTON_TIME),
      },
      stepForwardButtonOptions: {
        ...FLAT_PLAY_PAUSE_STEP_BUTTON_OPTIONS.stepForwardButtonOptions,
        listener: () => step(STEP_BUTTON_TIME),
      },
    },
  });
  clock.finishedEmitter.addListener(() => timeControl.addAccessibleContextResponse(createFinishedResponse()));
  return timeControl;
}

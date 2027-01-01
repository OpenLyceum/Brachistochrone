/**
 * TrackScreenView.ts
 *
 * The layout every screen shares: track window, time bars and time controls on
 * the left, and a control panel on the right.
 */

import type { TReadOnlyProperty } from "scenerystack/axon";
import { Node } from "scenerystack/scenery";
import { ScreenView, type ScreenViewOptions } from "scenerystack/sim";
import { FONTS, PLAY_AREA_WIDTH, SCREEN_VIEW_MARGIN } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceClock } from "../model/RaceClock.js";
import { createRaceTimeControl } from "./createRaceTimeControl.js";
import { createBackground, createResetAllButton } from "./createScreenControls.js";
import { createText } from "./createText.js";
import type { Racer } from "./Racer.js";
import { TimeBarsNode } from "./TimeBarsNode.js";
import { TrackWindowNode } from "./TrackWindowNode.js";
import { createBeadNode } from "./trackNodes.js";

const TITLE_HEIGHT = 22;
const BARS_GAP = 8;

export type TrackScreenContent = {
  readonly title: TReadOnlyProperty<string>;
  /** In the order of their bars. Later beads are drawn on top. */
  readonly racers: readonly Racer[];
  /** Tracks and other drawings, back to front. */
  readonly tracks: Node[];
  /** Points the student moves, in traversal order. */
  readonly handles: Node[];
  /** Show bars only for the time that has passed. */
  readonly growBarsWithRace: boolean;
  /** What to say when the last bead arrives. */
  readonly createFinishedResponse: () => string;
  readonly controlPanel: Node & { readonly focusOrder: Node[] };
};

export class TrackScreenView extends ScreenView {
  protected constructor(
    model: { readonly clock: RaceClock; reset: () => void },
    content: TrackScreenContent,
    options: ScreenViewOptions,
  ) {
    super(options);
    const a11y = StringManager.getInstance().getCommonA11yStrings();
    const { clock } = model;
    const { racers, controlPanel } = content;

    const title = createText(content.title, PLAY_AREA_WIDTH, {
      font: FONTS.TITLE,
      left: SCREEN_VIEW_MARGIN,
      top: SCREEN_VIEW_MARGIN,
    });
    const beads = racers.map((racer) =>
      createBeadNode(racer.pathProperty, clock.timer.timeProperty, racer.color, racer.isShownProperty),
    );
    const trackWindow = new TrackWindowNode(content.tracks, content.handles, beads);
    trackWindow.x = SCREEN_VIEW_MARGIN;
    trackWindow.y = SCREEN_VIEW_MARGIN + TITLE_HEIGHT;

    const timeBars = new TimeBarsNode(racers, clock, content.growBarsWithRace);
    timeBars.x = SCREEN_VIEW_MARGIN;
    timeBars.y = trackWindow.bottom + BARS_GAP;

    const timeControl = createRaceTimeControl(clock, racers, content.createFinishedResponse);
    timeControl.centerX = SCREEN_VIEW_MARGIN + PLAY_AREA_WIDTH / 2;
    timeControl.bottom = this.layoutBounds.maxY - SCREEN_VIEW_MARGIN / 2;

    controlPanel.right = this.layoutBounds.maxX - SCREEN_VIEW_MARGIN;
    controlPanel.top = SCREEN_VIEW_MARGIN;

    const resetAllButton = createResetAllButton(
      this.layoutBounds,
      a11y.resetAllHelpStringProperty,
      a11y.resetAllStringProperty,
      () => {
        this.interruptSubtreeInput();
        model.reset();
      },
    );

    for (const node of [
      createBackground(this.layoutBounds),
      title,
      trackWindow,
      timeBars,
      timeControl,
      controlPanel,
      resetAllButton,
    ]) {
      this.addChild(node);
    }
    this.addChild(
      new Node({ pdomOrder: [...content.handles, timeControl, ...controlPanel.focusOrder, resetAllButton] }),
    );
  }
}

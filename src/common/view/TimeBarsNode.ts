/**
 * TimeBarsNode.ts
 *
 * One bar for each bead on a shared time axis, divided into the times spent on
 * the pieces of its track. A line marks the present time of the race.
 */

import { DerivedProperty, Multilink, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { Shape } from "scenerystack/kite";
import { Line, Node, Path, Rectangle, Text } from "scenerystack/scenery";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { FONTS, PLAY_AREA_WIDTH } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { RaceClock } from "../model/RaceClock.js";
import { createText } from "./createText.js";
import type { Racer } from "./Racer.js";

const LABEL_WIDTH = 96;
const CHART_WIDTH = PLAY_AREA_WIDTH - LABEL_WIDTH - 12;
const TITLE_HEIGHT = 21;
const ROW_HEIGHT = 20;
const BAR_HEIGHT = 14;
const PIECE_GAP = 1.5;
const PALE_OPACITY = 0.6;

/** Ends the axis can have (s), each with the space between its ticks (s). */
const AXES = [
  { max: 2, tick: 0.25 },
  { max: 3, tick: 0.5 },
  { max: 5, tick: 0.5 },
  { max: 8, tick: 1 },
] as const;
type Axis = (typeof AXES)[number];
const LONGEST_AXIS: Axis = AXES[3];

/** Lives as long as its screen, so it has no dispose. */
export class TimeBarsNode extends Node {
  /** @param growWithRace - show only the time that has passed, so that the bars do not give away the winner */
  public constructor(racers: readonly Racer[], clock: RaceClock, growWithRace: boolean) {
    super();
    const strings = StringManager.getInstance().getCommonStrings();
    const chartHeight = racers.length * ROW_HEIGHT;
    const timeProperty = clock.timer.timeProperty;

    const axisProperty: TReadOnlyProperty<Axis> = DerivedProperty.deriveAny(
      racers.map((racer) => racer.pathProperty),
      () => {
        const longest = Math.max(...racers.map((racer) => racer.pathProperty.value.duration));
        return AXES.find(({ max }) => max >= longest) ?? LONGEST_AXIS;
      },
    );

    const ticks = new Path(null, { stroke: BrachistochroneColors.graphGridColorProperty });
    const tickLabels = new Node();
    axisProperty.link(({ max, tick }) => {
      const shape = new Shape();
      const oldLabels = tickLabels.children;
      const labels: Node[] = [];
      for (let i = 0; i * tick <= max; i++) {
        const x = (i * tick * CHART_WIDTH) / max;
        shape.moveTo(x, 0).lineTo(x, chartHeight);
        labels.push(
          new Text(toFixed(i * tick, tick < 0.5 ? 2 : 1), {
            font: FONTS.SMALL,
            fill: BrachistochroneColors.textColorProperty,
            centerX: x,
            top: chartHeight + 2,
          }),
        );
      }
      ticks.shape = shape;
      tickLabels.children = labels;
      for (const label of oldLabels) {
        label.dispose();
      }
    });

    const rows = racers.map((racer, row) => {
      const solid = new Path(null, { fill: racer.color });
      const pale = new Path(null, { fill: racer.color, opacity: PALE_OPACITY });
      Multilink.multilink([racer.segmentTimesProperty, axisProperty, timeProperty], (segmentTimes, { max }, time) => {
        const shapes = [new Shape(), new Shape()] as const;
        let start = 0;
        segmentTimes.forEach((segmentTime, i) => {
          const end = growWithRace ? Math.min(start + segmentTime, time) : start + segmentTime;
          const width = ((end - start) * CHART_WIDTH) / max - PIECE_GAP;
          if (width > 0) {
            shapes[i % 2 === 0 ? 0 : 1].rect((start * CHART_WIDTH) / max, 0, width, BAR_HEIGHT);
          }
          start += segmentTime;
        });
        solid.shape = shapes[0];
        pale.shape = shapes[1];
      });
      const label = createText(racer.name, LABEL_WIDTH - 8, { fill: racer.color });
      label.localBoundsProperty.link(() => {
        label.right = -8;
        label.centerY = BAR_HEIGHT / 2;
      });
      return new Node({
        y: row * ROW_HEIGHT + (ROW_HEIGHT - BAR_HEIGHT) / 2,
        children: [label, solid, pale],
        visibleProperty: racer.isShownProperty,
      });
    });

    const nowLine = new Line(0, -2, 0, chartHeight + 2, {
      stroke: BrachistochroneColors.textColorProperty,
      lineWidth: 2,
      visibleProperty: clock.hasStartedProperty,
    });
    Multilink.multilink([timeProperty, axisProperty], (time, { max }) => {
      nowLine.x = (Math.min(time, max) * CHART_WIDTH) / max;
    });

    this.children = [
      createText(strings.barsTitleStringProperty, PLAY_AREA_WIDTH, { font: FONTS.TITLE, left: 0, top: 0 }),
      new Node({
        x: LABEL_WIDTH,
        y: TITLE_HEIGHT,
        children: [
          new Rectangle(0, 0, CHART_WIDTH, chartHeight, { fill: BrachistochroneColors.windowBackgroundColorProperty }),
          ticks,
          tickLabels,
          ...rows,
          nowLine,
        ],
      }),
    ];
  }
}

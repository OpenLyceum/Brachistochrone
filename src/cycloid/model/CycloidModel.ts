/**
 * CycloidModel.ts
 *
 * The student moves the finish, predicts where the fastest track runs, and tries
 * to beat it with a track of straight pieces.
 */

import { BooleanProperty, DerivedProperty, NumberProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { Vector2Property } from "scenerystack/dot";
import type { TModel } from "scenerystack/joist";
import {
  BEND_DEPTH_RANGE,
  BEND_FRACTIONS,
  FINISH_DEFAULT,
  LEVEL_RATIO_TOLERANCE,
} from "../../BrachistochroneConstants.js";
import { ChoiceCheck } from "../../common/model/ChoiceCheck.js";
import { CycloidDescent } from "../../common/model/CycloidDescent.js";
import { createBentTrack, type PolylineDescent } from "../../common/model/PolylineDescent.js";
import { RaceClock } from "../../common/model/RaceClock.js";
import { displayedPercentOver } from "../../common/model/rounding.js";

/** Where the fastest track runs: down all the way, below the finish and back up, or to its lowest point exactly. */
export type FastestCourse = "down" | "below" | "level";

export class CycloidModel implements TModel {
  public readonly finishProperty = new Vector2Property(FINISH_DEFAULT);
  /** Depth of each bend of the student's track (m). */
  public readonly depthProperties = BEND_FRACTIONS.map(
    (fraction) => new NumberProperty(fraction * FINISH_DEFAULT.y, { range: BEND_DEPTH_RANGE }),
  );
  public readonly trackProperty: TReadOnlyProperty<PolylineDescent>;
  public readonly fastestProperty: TReadOnlyProperty<CycloidDescent>;

  /** Horizontal distance to the finish over the drop. It alone decides the shape of the fastest track. */
  public readonly ratioProperty: TReadOnlyProperty<number>;
  public readonly courseProperty: TReadOnlyProperty<FastestCourse>;
  /** How much more time the student's track takes than the fastest (%). */
  public readonly percentOverFastestProperty: TReadOnlyProperty<number>;

  public readonly prediction = new ChoiceCheck<FastestCourse>("down");
  public readonly alwaysShowFastestProperty = new BooleanProperty(false);
  public readonly showCircleProperty = new BooleanProperty(true);
  /** The fastest track stays hidden until a prediction is checked, unless the student asks for it. */
  public readonly isFastestShownProperty: TReadOnlyProperty<boolean>;

  public readonly clock: RaceClock;
  private readonly durationProperty: TReadOnlyProperty<number>;

  public constructor() {
    this.fastestProperty = new DerivedProperty([this.finishProperty], (finish) => new CycloidDescent(finish));
    this.trackProperty = DerivedProperty.deriveAny([this.finishProperty, ...this.depthProperties], () =>
      createBentTrack(
        this.depthProperties.map((property) => property.value),
        this.finishProperty.value,
      ),
    );
    this.ratioProperty = new DerivedProperty([this.finishProperty], ({ x, y }) => x / y);
    this.courseProperty = new DerivedProperty([this.ratioProperty], (ratio): FastestCourse => {
      const excess = ratio - Math.PI / 2;
      return Math.abs(excess) <= LEVEL_RATIO_TOLERANCE ? "level" : excess > 0 ? "below" : "down";
    });
    this.percentOverFastestProperty = new DerivedProperty(
      [this.trackProperty, this.fastestProperty],
      (track, fastest) => displayedPercentOver(track.duration, fastest.duration),
    );
    this.isFastestShownProperty = new DerivedProperty(
      [this.alwaysShowFastestProperty, this.prediction.submittedProperty],
      (alwaysShow, submitted) => alwaysShow || submitted !== null,
    );
    // No track beats the fastest, so the student's bead always arrives last.
    this.durationProperty = new DerivedProperty([this.trackProperty], (track) => track.duration);
    this.clock = new RaceClock(this.durationProperty);
    this.trackProperty.lazyLink(() => this.clock.rewind());
    this.finishProperty.lazyLink(() => this.prediction.clear());
  }

  public step(dt: number): void {
    this.clock.step(dt);
  }

  public reset(): void {
    this.finishProperty.reset();
    for (const property of this.depthProperties) {
      property.reset();
    }
    this.clock.reset();
    this.prediction.reset();
    this.alwaysShowFastestProperty.reset();
    this.showCircleProperty.reset();
  }

  public dispose(): void {
    this.clock.dispose();
    this.durationProperty.dispose();
    this.isFastestShownProperty.dispose();
    this.showCircleProperty.dispose();
    this.alwaysShowFastestProperty.dispose();
    this.prediction.dispose();
    this.percentOverFastestProperty.dispose();
    this.courseProperty.dispose();
    this.ratioProperty.dispose();
    this.trackProperty.dispose();
    this.fastestProperty.dispose();
    for (const property of this.depthProperties) {
      property.dispose();
    }
    this.finishProperty.dispose();
  }
}

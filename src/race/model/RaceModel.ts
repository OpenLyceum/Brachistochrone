/**
 * RaceModel.ts
 *
 * Two beads race down two tracks with the same start and finish. Each track is
 * two straight pieces that meet at a bend the student moves.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { Vector2Property } from "scenerystack/dot";
import type { TModel } from "scenerystack/joist";
import { FINISH_DEFAULT, RACE_BEND_A_DEFAULT, RACE_BEND_B_DEFAULT } from "../../BrachistochroneConstants.js";
import { ChoiceCheck } from "../../common/model/ChoiceCheck.js";
import { PolylineDescent } from "../../common/model/PolylineDescent.js";
import { RaceClock } from "../../common/model/RaceClock.js";
import { displayedTime } from "../../common/model/rounding.js";

export type RaceOutcome = "a" | "b" | "tie";

export class RaceModel implements TModel {
  public readonly bendAProperty = new Vector2Property(RACE_BEND_A_DEFAULT);
  public readonly bendBProperty = new Vector2Property(RACE_BEND_B_DEFAULT);

  public readonly trackAProperty: TReadOnlyProperty<PolylineDescent>;
  public readonly trackBProperty: TReadOnlyProperty<PolylineDescent>;
  public readonly outcomeProperty: TReadOnlyProperty<RaceOutcome>;

  public readonly clock: RaceClock;

  /** The predicted winner, submitted when the beads are released. */
  public readonly prediction = new ChoiceCheck<RaceOutcome>("a");

  private readonly durationProperty: TReadOnlyProperty<number>;

  public constructor() {
    this.trackAProperty = new DerivedProperty(
      [this.bendAProperty],
      (bend) => new PolylineDescent([bend, FINISH_DEFAULT]),
    );
    this.trackBProperty = new DerivedProperty(
      [this.bendBProperty],
      (bend) => new PolylineDescent([bend, FINISH_DEFAULT]),
    );
    const tracks = [this.trackAProperty, this.trackBProperty] as const;
    this.outcomeProperty = new DerivedProperty(tracks, (a, b): RaceOutcome => {
      const lead = displayedTime(b.duration) - displayedTime(a.duration);
      return lead === 0 ? "tie" : lead > 0 ? "a" : "b";
    });
    this.durationProperty = new DerivedProperty(tracks, (a, b) => Math.max(a.duration, b.duration));
    this.clock = new RaceClock(this.durationProperty);
    this.clock.startedEmitter.addListener(() => this.prediction.submit());

    const startOver = () => {
      this.clock.rewind();
      this.prediction.clear();
    };
    this.bendAProperty.lazyLink(startOver);
    this.bendBProperty.lazyLink(startOver);
  }

  public step(dt: number): void {
    this.clock.step(dt);
  }

  public reset(): void {
    this.bendAProperty.reset();
    this.bendBProperty.reset();
    this.clock.reset();
    this.prediction.reset();
  }

  public dispose(): void {
    this.clock.dispose();
    this.prediction.dispose();
    this.durationProperty.dispose();
    this.outcomeProperty.dispose();
    this.trackAProperty.dispose();
    this.trackBProperty.dispose();
    this.bendAProperty.dispose();
    this.bendBProperty.dispose();
  }
}

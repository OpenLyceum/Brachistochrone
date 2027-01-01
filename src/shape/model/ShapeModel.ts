/**
 * ShapeModel.ts
 *
 * The student shapes a track with five bends and races it against a straight
 * ramp, to find out when a longer track is faster.
 */

import { DerivedProperty, NumberProperty, Property, type TReadOnlyProperty } from "scenerystack/axon";
import type { TModel } from "scenerystack/joist";
import {
  BEND_DEPTH_RANGE,
  BEND_FRACTIONS,
  BREAK_EVEN_MIN_EXTRA_LENGTH,
  BREAK_EVEN_TIME_TOLERANCE,
  FINISH_DEFAULT,
  LONGER_GOAL_PERCENT,
  NEAR_FASTEST_PERCENT,
  TRACK_LOG_CAPACITY,
} from "../../BrachistochroneConstants.js";
import { ChoiceCheck } from "../../common/model/ChoiceCheck.js";
import { CycloidDescent } from "../../common/model/CycloidDescent.js";
import { createBentTrack, type PolylineDescent } from "../../common/model/PolylineDescent.js";
import { RaceClock } from "../../common/model/RaceClock.js";
import { displayedPercentOver, displayedTime } from "../../common/model/rounding.js";

export type ShapeGoal = "breakEven" | "longerFaster" | "nearFastest";

export type LoggedTrack = { readonly number: number; readonly track: PolylineDescent };

/** Depths that put every bend on the straight line to the finish. */
const RAMP_DEPTHS = BEND_FRACTIONS.map((fraction) => fraction * FINISH_DEFAULT.y);
const RAMP = createBentTrack(RAMP_DEPTHS, FINISH_DEFAULT);
const FASTEST = new CycloidDescent(FINISH_DEFAULT);

export class ShapeModel implements TModel {
  /** Depth of each bend (m). */
  public readonly depthProperties = RAMP_DEPTHS.map((depth) => new NumberProperty(depth, { range: BEND_DEPTH_RANGE }));
  public readonly trackProperty: TReadOnlyProperty<PolylineDescent>;
  /** The straight ramp, which never changes. */
  public readonly rampProperty: TReadOnlyProperty<PolylineDescent> = new Property(RAMP);

  /** How much longer the track is than the ramp (%). */
  public readonly percentLongerProperty: TReadOnlyProperty<number>;
  /** How much more time the track takes than the fastest of any shape (%). */
  public readonly percentOverFastestProperty: TReadOnlyProperty<number>;

  public readonly clock: RaceClock;
  public readonly goalCheck = new ChoiceCheck<ShapeGoal>("breakEven");
  /** Whether the track meets the goal that was submitted. */
  public readonly isGoalMetProperty: TReadOnlyProperty<boolean>;

  /** The latest recorded tracks, oldest first. */
  public readonly logProperty = new Property<readonly LoggedTrack[]>([]);

  private readonly durationProperty: TReadOnlyProperty<number>;

  public constructor() {
    this.trackProperty = DerivedProperty.deriveAny(this.depthProperties, () =>
      createBentTrack(
        this.depthProperties.map((property) => property.value),
        FINISH_DEFAULT,
      ),
    );
    this.percentLongerProperty = new DerivedProperty([this.trackProperty], (track) =>
      displayedPercentOver(track.length, RAMP.length),
    );
    this.percentOverFastestProperty = new DerivedProperty([this.trackProperty], (track) =>
      displayedPercentOver(track.duration, FASTEST.duration),
    );
    this.isGoalMetProperty = new DerivedProperty(
      [this.goalCheck.submittedProperty, this.trackProperty],
      (goal) => goal !== null && this.isGoalMet(goal),
    );
    this.durationProperty = new DerivedProperty([this.trackProperty], (track) =>
      Math.max(track.duration, RAMP.duration),
    );
    this.clock = new RaceClock(this.durationProperty);
    this.trackProperty.lazyLink(() => {
      this.clock.rewind();
      this.goalCheck.clear();
    });
  }

  /** Adds the track to the log. Returns null if it is already the latest entry. */
  public record(): LoggedTrack | null {
    const log = this.logProperty.value;
    const latest = log.at(-1);
    const track = this.trackProperty.value;
    if (latest?.track === track) {
      return null;
    }
    const entry = { number: (latest?.number ?? 0) + 1, track };
    this.logProperty.value = [...log, entry].slice(-TRACK_LOG_CAPACITY);
    return entry;
  }

  public step(dt: number): void {
    this.clock.step(dt);
  }

  private isGoalMet(goal: ShapeGoal): boolean {
    const track = this.trackProperty.value;
    const timeSaved = displayedTime(RAMP.duration) - displayedTime(track.duration);
    switch (goal) {
      case "breakEven":
        return (
          track.length - RAMP.length >= BREAK_EVEN_MIN_EXTRA_LENGTH &&
          displayedTime(Math.abs(timeSaved)) <= BREAK_EVEN_TIME_TOLERANCE
        );
      case "longerFaster":
        return this.percentLongerProperty.value >= LONGER_GOAL_PERCENT && timeSaved > 0;
      case "nearFastest":
        return this.percentOverFastestProperty.value <= NEAR_FASTEST_PERCENT;
      default:
        return false;
    }
  }

  public reset(): void {
    for (const property of this.depthProperties) {
      property.reset();
    }
    this.clock.reset();
    this.goalCheck.reset();
    this.logProperty.reset();
  }

  public dispose(): void {
    this.clock.dispose();
    this.isGoalMetProperty.dispose();
    this.goalCheck.dispose();
    this.logProperty.dispose();
    this.durationProperty.dispose();
    this.percentOverFastestProperty.dispose();
    this.percentLongerProperty.dispose();
    this.rampProperty.dispose();
    this.trackProperty.dispose();
    for (const property of this.depthProperties) {
      property.dispose();
    }
  }
}

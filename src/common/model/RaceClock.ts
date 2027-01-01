/**
 * RaceClock.ts
 *
 * Time since the beads were released. The clock stops when the last bead arrives,
 * and playing again from there starts a new race.
 */

import { DerivedProperty, Emitter, type TReadOnlyProperty } from "scenerystack/axon";
import { clamp } from "scenerystack/dot";
import { TimeSpeed } from "scenerystack/scenery-phet";
import { SLOW_MOTION_FACTOR } from "../../BrachistochroneConstants.js";
import { TimeModel } from "../TimeModel.js";

export class RaceClock {
  public readonly timer = new TimeModel({
    timeSpeedMultipliers: new Map([
      [TimeSpeed.NORMAL, 1],
      [TimeSpeed.SLOW, SLOW_MOTION_FACTOR],
    ]),
  });

  public readonly hasStartedProperty: TReadOnlyProperty<boolean>;
  public readonly isOverProperty: TReadOnlyProperty<boolean>;

  /** Fires when the beads leave the start. */
  public readonly startedEmitter = new Emitter();
  /** Fires when the last bead has arrived and everything that depends on the time is up to date. */
  public readonly finishedEmitter = new Emitter();

  private readonly durationProperty: TReadOnlyProperty<number>;

  /** @param durationProperty - time at which the last bead arrives (s). Call rewind() when a track changes. */
  public constructor(durationProperty: TReadOnlyProperty<number>) {
    this.durationProperty = durationProperty;
    this.hasStartedProperty = new DerivedProperty([this.timer.timeProperty], (time) => time > 0);
    this.isOverProperty = new DerivedProperty(
      [this.timer.timeProperty, durationProperty],
      (time, duration) => time >= duration,
    );
    this.timer.isPlayingProperty.lazyLink((isPlaying) => {
      if (isPlaying && this.isOverProperty.value) {
        this.timer.timeProperty.value = 0;
      }
    });
  }

  public step(dt: number): void {
    const elapsed = this.timer.scaledDt(dt);
    if (elapsed > 0) {
      this.advance(elapsed);
    }
  }

  /** Moves the clock, playing or not, and keeps it within the race. */
  public advance(elapsed: number): void {
    const wasOver = this.isOverProperty.value;
    const hadStarted = this.hasStartedProperty.value;
    const time = clamp(this.timer.timeProperty.value + elapsed, 0, this.durationProperty.value);
    if (!hadStarted && time > 0) {
      this.startedEmitter.emit();
    }
    this.timer.timeProperty.value = time;
    if (this.isOverProperty.value) {
      this.timer.isPlayingProperty.value = false;
      if (!wasOver) {
        this.finishedEmitter.emit();
      }
    }
  }

  /** Puts the beads back at the start and waits. */
  public rewind(): void {
    this.timer.isPlayingProperty.value = false;
    this.timer.timeProperty.value = 0;
  }

  public reset(): void {
    this.timer.reset();
  }

  public dispose(): void {
    this.hasStartedProperty.dispose();
    this.isOverProperty.dispose();
    this.startedEmitter.dispose();
    this.finishedEmitter.dispose();
    this.timer.dispose();
  }
}

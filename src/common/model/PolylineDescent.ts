/**
 * PolylineDescent.ts
 *
 * A bead sliding without friction, from rest, along straight pieces of wire.
 *
 * Energy conservation fixes the speed at each depth, v = √(2 g depth), and the
 * acceleration along a straight piece is constant, so the time on each piece is
 * exactly its length over the mean of the speeds at its ends. At a bend the bead
 * changes direction and keeps its speed.
 */

import { Vector2 } from "scenerystack/dot";
import { BEND_FRACTIONS, GRAVITY } from "../../BrachistochroneConstants.js";
import type { DescentPath } from "./DescentPath.js";

/** Speed after falling from rest through a depth (m/s). */
function speedAtDepth(depth: number): number {
  return Math.sqrt(2 * GRAVITY * depth);
}

export class PolylineDescent implements DescentPath {
  public readonly length: number;
  public readonly duration: number;
  public readonly outline: readonly Vector2[];
  /** Time spent on each piece (s). */
  public readonly segmentTimes: readonly number[];

  /** @param pointsAfterStart - ends of the pieces, (x, depth) in m, all below the start */
  public constructor(pointsAfterStart: readonly Vector2[]) {
    this.outline = [Vector2.ZERO, ...pointsAfterStart];
    const segmentTimes: number[] = [];
    let length = 0;
    let previous = Vector2.ZERO;
    for (const point of pointsAfterStart) {
      if (point.y <= 0) {
        throw new Error("A bead released from rest cannot pass a point that is not below the start");
      }
      const segmentLength = previous.distance(point);
      segmentTimes.push((2 * segmentLength) / (speedAtDepth(previous.y) + speedAtDepth(point.y)));
      length += segmentLength;
      previous = point;
    }
    this.segmentTimes = segmentTimes;
    this.length = length;
    this.duration = segmentTimes.reduce((sum, time) => sum + time, 0);
  }

  public positionAt(time: number): Vector2 {
    let elapsed = Math.max(0, time);
    for (const [i, segmentTime] of this.segmentTimes.entries()) {
      const start = this.outline[i] as Vector2;
      const end = this.outline[i + 1] as Vector2;
      if (elapsed < segmentTime) {
        const startSpeed = speedAtDepth(start.y);
        const acceleration = (speedAtDepth(end.y) - startSpeed) / segmentTime;
        const distance = startSpeed * elapsed + (acceleration * elapsed * elapsed) / 2;
        return start.blend(end, distance / start.distance(end));
      }
      elapsed -= segmentTime;
    }
    return this.outline[this.outline.length - 1] as Vector2;
  }
}

/** Horizontal places of the five bends on the way to a finish (m). */
export function bendPositions(finish: Vector2): number[] {
  return BEND_FRACTIONS.map((fraction) => fraction * finish.x);
}

/** A track with a bend at each of the five places, at the given depths (m). */
export function createBentTrack(depths: readonly number[], finish: Vector2): PolylineDescent {
  return new PolylineDescent([...bendPositions(finish).map((x, i) => new Vector2(x, depths[i] as number)), finish]);
}

/**
 * CycloidDescent.ts
 *
 * The fastest frictionless track between two points: the curve traced by a point
 * on a circle that rolls along the underside of a level line through the start.
 *
 * With rolling angle φ and circle radius r, the curve is x = r (φ − sin φ),
 * depth = r (1 − cos φ). A bead released from rest on it has φ = t √(g/r), so the
 * circle that carries the bead rolls at a steady rate.
 */

import { Vector2 } from "scenerystack/dot";
import { GRAVITY } from "../../BrachistochroneConstants.js";
import type { DescentPath } from "./DescentPath.js";

const OUTLINE_PIECES = 120;
/** Halvings of an angle interval of 2π, enough to reach rounding error. */
const BISECTIONS = 60;

/** Solves f(φ) = target for an f that increases over 0 < φ < 2π. */
function solveAngle(f: (angle: number) => number, target: number): number {
  let low = 0;
  let high = 2 * Math.PI;
  for (let i = 0; i < BISECTIONS; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

export class CycloidDescent implements DescentPath {
  /** Radius of the rolling circle (m). */
  public readonly radius: number;
  public readonly length: number;
  public readonly duration: number;
  public readonly outline: readonly Vector2[];

  /** How far the circle has rolled when the bead arrives (radians). */
  private readonly finishAngle: number;

  /** @param finish - (x, depth) in m, both positive */
  public constructor(finish: Vector2) {
    this.finishAngle = solveAngle((angle) => (angle - Math.sin(angle)) / (1 - Math.cos(angle)), finish.x / finish.y);
    this.radius = finish.y / (1 - Math.cos(this.finishAngle));
    this.length = 4 * this.radius * (1 - Math.cos(this.finishAngle / 2));
    this.duration = this.finishAngle * Math.sqrt(this.radius / GRAVITY);
    this.outline = Array.from({ length: OUTLINE_PIECES + 1 }, (_, i) =>
      this.pointAt((i / OUTLINE_PIECES) * this.finishAngle),
    );
  }

  /** How far the circle has rolled at a time since release (radians). It stops at the finish. */
  public angleAt(time: number): number {
    return Math.min(Math.max(0, time) * Math.sqrt(GRAVITY / this.radius), this.finishAngle);
  }

  public positionAt(time: number): Vector2 {
    return this.pointAt(this.angleAt(time));
  }

  /** Times spent between neighboring places, from the start through each x (m) to the finish (s). */
  public timesBetween(xs: readonly number[]): number[] {
    const arrivals = xs.map((x) => solveAngle((angle) => this.pointAt(angle).x, x) * Math.sqrt(this.radius / GRAVITY));
    return [...arrivals, this.duration].map((arrival, i) => arrival - (i === 0 ? 0 : (arrivals[i - 1] as number)));
  }

  private pointAt(angle: number): Vector2 {
    return new Vector2(this.radius * (angle - Math.sin(angle)), this.radius * (1 - Math.cos(angle)));
  }
}

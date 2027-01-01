import { Vector2 } from "scenerystack/dot";
import { describe, expect, it } from "vitest";
import { BEND_DEPTH_RANGE, FINISH_BOUNDS, GRAVITY } from "../../../src/BrachistochroneConstants.js";
import { CycloidDescent } from "../../../src/common/model/CycloidDescent.js";
import type { DescentPath } from "../../../src/common/model/DescentPath.js";
import { bendPositions, createBentTrack, PolylineDescent } from "../../../src/common/model/PolylineDescent.js";

const FINISH = new Vector2(5, 2);

/** Finishes over the whole region where one can be dragged. */
const FINISHES: Vector2[] = [];
for (let x = FINISH_BOUNDS.minX; x <= FINISH_BOUNDS.maxX; x += 0.5) {
  for (let y = FINISH_BOUNDS.minY; y <= FINISH_BOUNDS.maxY; y += 0.25) {
    FINISHES.push(new Vector2(x, y));
  }
}

/** Largest error in v² = 2 g depth along a path, from finite differences. */
function energyError(path: DescentPath, skip: (time: number) => boolean): number {
  const h = 1e-5;
  let worst = 0;
  for (let i = 1; i < 200; i++) {
    const time = (i / 200) * path.duration;
    if (!skip(time)) {
      const speed = path.positionAt(time + h).distance(path.positionAt(time - h)) / (2 * h);
      worst = Math.max(worst, Math.abs(speed ** 2 / (2 * GRAVITY) - path.positionAt(time).y));
    }
  }
  return worst;
}

describe("PolylineDescent", () => {
  it("matches the textbook time down a straight ramp, however it is divided", () => {
    const expected = Math.sqrt((2 * FINISH.magnitudeSquared) / (GRAVITY * FINISH.y));
    expect(new PolylineDescent([FINISH]).duration).toBeCloseTo(expected, 10);
    expect(new PolylineDescent([FINISH.timesScalar(0.3), FINISH]).duration).toBeCloseTo(expected, 10);
  });

  it("conserves energy and ends each piece on time", () => {
    const track = createBentTrack([0.9, 0.3, 2.5, 1, 3], FINISH);
    const arrivals = track.segmentTimes.map((_, i) => track.segmentTimes.slice(0, i + 1).reduce((a, b) => a + b, 0));
    arrivals.forEach((arrival, i) => {
      expect(track.positionAt(arrival).distance(track.outline[i + 1] as Vector2)).toBeLessThan(1e-9);
    });
    expect(energyError(track, (time) => arrivals.some((arrival) => Math.abs(arrival - time) < 1e-4))).toBeLessThan(
      1e-4,
    );
  });

  it("stays at the ends before the release and after the finish", () => {
    const track = new PolylineDescent([FINISH]);
    expect(track.positionAt(-1).equals(Vector2.ZERO)).toBe(true);
    expect(track.positionAt(99).equals(FINISH)).toBe(true);
  });

  it("rejects a point that a bead from rest cannot pass", () => {
    expect(() => new PolylineDescent([new Vector2(1, 0), FINISH])).toThrow();
  });
});

describe("CycloidDescent", () => {
  it("ends at every possible finish", () => {
    for (const finish of FINISHES) {
      const cycloid = new CycloidDescent(finish);
      expect(cycloid.positionAt(cycloid.duration).distance(finish)).toBeLessThan(1e-9);
    }
  });

  it("conserves energy", () => {
    expect(energyError(new CycloidDescent(FINISH), () => false)).toBeLessThan(1e-4);
  });

  it("is the limit, from above, of fine straight pieces along it", () => {
    const cycloid = new CycloidDescent(FINISH);
    const pieces = (count: number) =>
      new PolylineDescent(
        Array.from({ length: count }, (_, i) => cycloid.positionAt(((i + 1) / count) * cycloid.duration)),
      );
    const [coarse, fine] = [pieces(20), pieces(2000)];
    expect(coarse.duration).toBeGreaterThan(fine.duration);
    expect(fine.duration).toBeGreaterThan(cycloid.duration);
    expect(fine.duration).toBeCloseTo(cycloid.duration, 5);
    expect(fine.length).toBeCloseTo(cycloid.length, 5);
  });

  it("is never beaten by a track with five bends", () => {
    const depths = [BEND_DEPTH_RANGE.min, 0.6, 1.2, 1.8, 2.4, BEND_DEPTH_RANGE.max];
    const winners: string[] = [];
    for (const finish of FINISHES) {
      const fastest = new CycloidDescent(finish).duration;
      for (let code = 0; code < depths.length ** 5; code += 7) {
        const track = createBentTrack(
          [0, 1, 2, 3, 4].map((i) => depths[Math.floor(code / depths.length ** i) % depths.length] as number),
          finish,
        );
        if (track.duration <= fastest) {
          winners.push(`${code} to ${finish.toString()}`);
        }
      }
    }
    expect(winners).toEqual([]);
  });

  it("divides its time among the places of the bends", () => {
    const cycloid = new CycloidDescent(FINISH);
    const xs = bendPositions(FINISH);
    const times = cycloid.timesBetween(xs);
    let elapsed = 0;
    xs.forEach((x, i) => {
      elapsed += times[i] as number;
      expect(cycloid.positionAt(elapsed).x).toBeCloseTo(x, 8);
    });
    expect(elapsed + (times.at(-1) as number)).toBeCloseTo(cycloid.duration, 10);
  });
});

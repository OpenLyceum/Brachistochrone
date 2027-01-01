import { beforeEach, describe, expect, it } from "vitest";
import { type ShapeGoal, ShapeModel } from "../../../src/shape/model/ShapeModel.js";

describe("ShapeModel", () => {
  let model: ShapeModel;
  beforeEach(() => {
    model = new ShapeModel();
  });

  const shape = (...depths: number[]) => {
    model.depthProperties.forEach((property, i) => {
      property.value = depths[i] as number;
    });
  };
  const meets = (goal: ShapeGoal) => {
    model.goalCheck.choiceProperty.value = goal;
    model.goalCheck.submit();
    return model.isGoalMetProperty.value;
  };

  it("starts as the ramp, which meets no goal", () => {
    expect(model.percentLongerProperty.value).toBe(0);
    expect(model.trackProperty.value.duration).toBeCloseTo(model.rampProperty.value.duration, 10);
    expect([meets("breakEven"), meets("longerFaster"), meets("nearFastest")]).toEqual([false, false, false]);
  });

  it("can meet the two goals about fast tracks", () => {
    shape(0.96, 1.58, 2.03, 2.25, 2.24);
    expect(meets("nearFastest")).toBe(true);
    expect(meets("longerFaster")).toBe(true);
    expect(meets("breakEven")).toBe(false);
  });

  it("can break even with a longer track, using steps of 1 cm", () => {
    shape(0.16, 0.44, 0.8, 1.2, 1.6);
    let found = false;
    for (let depth = 0.1; depth <= 3.2 && !found; depth += 0.01) {
      (model.depthProperties[3] as { value: number }).value = depth;
      found = meets("breakEven");
    }
    expect(found).toBe(true);
    expect(meets("longerFaster") && meets("breakEven")).toBe(false);
  });

  it("withdraws a verdict and restarts the race when the track changes", () => {
    meets("nearFastest");
    model.clock.advance(0.5);
    shape(1, 1, 1, 1, 1);
    expect(model.goalCheck.submittedProperty.value).toBeNull();
    expect(model.clock.hasStartedProperty.value).toBe(false);
  });

  it("logs different tracks and keeps the latest four", () => {
    expect(model.record()?.number).toBe(1);
    expect(model.record()).toBeNull();
    for (let i = 1; i <= 5; i++) {
      shape(1, 1, 1, 1, 1 + i / 10);
      model.record();
    }
    expect(model.logProperty.value.map(({ number }) => number)).toEqual([3, 4, 5, 6]);
  });
});

import { Vector2 } from "scenerystack/dot";
import { beforeEach, describe, expect, it } from "vitest";
import { DRAG_GRID, FINISH_BOUNDS } from "../../../src/BrachistochroneConstants.js";
import { CycloidModel } from "../../../src/cycloid/model/CycloidModel.js";

describe("CycloidModel", () => {
  let model: CycloidModel;
  beforeEach(() => {
    model = new CycloidModel();
  });

  it("describes the course of the fastest track correctly for every finish", () => {
    const seen = new Set<string>();
    for (let x = FINISH_BOUNDS.minX; x <= FINISH_BOUNDS.maxX; x += DRAG_GRID) {
      for (let y = FINISH_BOUNDS.minY; y <= FINISH_BOUNDS.maxY; y += DRAG_GRID) {
        model.finishProperty.value = new Vector2(x, y);
        const lowest = Math.max(...model.fastestProperty.value.outline.map((point) => point.y));
        const course = model.courseProperty.value;
        seen.add(course);
        if (course === "level") {
          expect(lowest - y).toBeLessThan(0.002);
        } else {
          expect(lowest > y + 1e-9).toBe(course === "below");
        }
      }
    }
    expect(seen.size).toBe(3);
  });

  it("hides the fastest track until a prediction is checked", () => {
    expect(model.isFastestShownProperty.value).toBe(false);
    model.prediction.submit();
    expect(model.isFastestShownProperty.value).toBe(true);
    // Reshaping the student's track does not change the answer; moving the finish does.
    (model.depthProperties[0] as { value: number }).value = 1;
    expect(model.isFastestShownProperty.value).toBe(true);
    model.finishProperty.value = new Vector2(3, 2);
    expect(model.isFastestShownProperty.value).toBe(false);
    model.alwaysShowFastestProperty.value = true;
    expect(model.isFastestShownProperty.value).toBe(true);
  });

  it("compares the student's track with the fastest", () => {
    expect(model.percentOverFastestProperty.value).toBeCloseTo(33, 0);
  });
});

import { Vector2 } from "scenerystack/dot";
import { beforeEach, describe, expect, it } from "vitest";
import { RaceModel } from "../../../src/race/model/RaceModel.js";

describe("RaceModel", () => {
  let model: RaceModel;
  beforeEach(() => {
    model = new RaceModel();
  });

  it("starts with a straight track that loses to a longer one", () => {
    const [a, b] = [model.trackAProperty.value, model.trackBProperty.value];
    expect(a.length).toBeCloseTo(Math.hypot(5, 2), 10);
    expect(b.length).toBeGreaterThan(a.length);
    expect(model.outcomeProperty.value).toBe("b");
  });

  it("calls equal tracks a tie", () => {
    model.bendBProperty.value = model.bendAProperty.value;
    expect(model.outcomeProperty.value).toBe("tie");
    // A straight track is the same wherever its bend sits.
    model.bendBProperty.value = new Vector2(1.25, 0.5);
    expect(model.outcomeProperty.value).toBe("tie");
  });

  it("locks the prediction at the release and withdraws it when a track changes", () => {
    model.prediction.choiceProperty.value = "b";
    model.clock.timer.isPlayingProperty.value = true;
    expect(model.prediction.submittedProperty.value).toBeNull();
    model.step(0.1);
    model.prediction.choiceProperty.value = "tie";
    expect(model.prediction.submittedProperty.value).toBe("b");
    model.bendAProperty.value = new Vector2(1, 1);
    expect(model.prediction.submittedProperty.value).toBeNull();
    expect(model.clock.hasStartedProperty.value).toBe(false);
  });

  it("resets", () => {
    model.bendAProperty.value = new Vector2(1, 1);
    model.prediction.choiceProperty.value = "tie";
    model.clock.advance(9);
    model.reset();
    expect(model.clock.isOverProperty.value).toBe(false);
    expect(model.outcomeProperty.value).toBe("b");
    expect(model.prediction.choiceProperty.value).toBe("a");
    expect(model.prediction.submittedProperty.value).toBeNull();
  });
});

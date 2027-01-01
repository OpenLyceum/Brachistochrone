/**
 * Memory-leak regression suite (fleet standard).
 *
 * List every model/view object that links Properties, adds listeners, or owns child
 * nodes, with a factory that builds a fresh instance. The shared harness in
 * tests/helpers/memoryLeak.ts (template-owned) checks that each one is garbage
 * collected after dispose() and leaves no survivors across repeated cycles
 * (idempotentDispose: true also checks a second dispose()). Add sim-specific leak
 * tests below using forceGC().
 */

import { NumberProperty } from "scenerystack/axon";
import { ChoiceCheck } from "../src/common/model/ChoiceCheck.js";
import { RaceClock } from "../src/common/model/RaceClock.js";
import { TimeModel } from "../src/common/TimeModel.js";
import { CycloidModel } from "../src/cycloid/model/CycloidModel.js";
import { RaceModel } from "../src/race/model/RaceModel.js";
import { ShapeModel } from "../src/shape/model/ShapeModel.js";
import { describeDisposalLeaks } from "./helpers/memoryLeak.js";

describeDisposalLeaks([
  { name: "TimeModel", create: () => new TimeModel(), idempotentDispose: true },
  { name: "ChoiceCheck", create: () => new ChoiceCheck<string>("a") },
  { name: "RaceClock", create: () => new RaceClock(new NumberProperty(1)) },
  { name: "RaceModel", create: () => new RaceModel() },
  { name: "ShapeModel", create: () => new ShapeModel() },
  { name: "CycloidModel", create: () => new CycloidModel() },
]);

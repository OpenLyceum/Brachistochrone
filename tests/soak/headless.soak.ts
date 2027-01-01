/**
 * By-hand headless soak: npm run test:soak:headless (never in CI).
 *
 * List the screens exactly as main.ts builds them. The harness in
 * tests/helpers/headlessSoak.ts (template-owned) presses every control, sets every slider,
 * steps, switches screens, flips the color profile and locale, presses Reset All, and
 * fails when listener counts, node counts or retained heap rise after every round.
 *
 * Add `actions` for what only this sim can do (record/clear, add/remove objects) and
 * `exclude` for controls that must not be pressed headless.
 */

import { StringProperty } from "scenerystack/axon";
import { Tandem } from "scenerystack/tandem";
import BrachistochroneColors from "../../src/BrachistochroneColors.js";
import { CycloidScreen } from "../../src/cycloid/CycloidScreen.js";
import { RaceScreen } from "../../src/race/RaceScreen.js";
import { ShapeScreen } from "../../src/shape/ShapeScreen.js";
import { describeHeadlessSoak } from "../helpers/headlessSoak.js";

describeHeadlessSoak({
  screens: () => [
    new RaceScreen({ name: new StringProperty("Race"), tandem: Tandem.OPT_OUT }),
    new ShapeScreen({ name: new StringProperty("Shape"), tandem: Tandem.OPT_OUT }),
    new CycloidScreen({ name: new StringProperty("Cycloid"), tandem: Tandem.OPT_OUT }),
  ],
  tracked: () => ({ BrachistochroneColors }),
});

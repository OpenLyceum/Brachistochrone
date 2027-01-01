/**
 * RaceScreen.ts
 *
 * The top-level Screen component. It wires together the model and view
 * factories and passes screen-level options (name, background color, tandem)
 * to the parent Screen class.
 *
 * Registered in the screens array in src/main.ts. Its home-screen and navigation-bar
 * icons come from createRaceIcon() in src/common/BrachistochroneScreenIcons.ts
 * (see doc/multi-screen.md).
 */
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { ScreenOptions } from "scenerystack/sim";
import { Screen } from "scenerystack/sim";
import type { Tandem } from "scenerystack/tandem";
import BrachistochroneColors from "../BrachistochroneColors.js";
import { createRaceIcon } from "../common/BrachistochroneScreenIcons.js";
import { RaceModel } from "./model/RaceModel.js";
import { RaceKeyboardHelpContent } from "./view/RaceKeyboardHelpContent.js";
import { RaceScreenView } from "./view/RaceScreenView.js";

// Require tandem to be explicit — accidental omission would break PhET-iO.
type RaceScreenOptions = ScreenOptions & { tandem: Tandem };

export class RaceScreen extends Screen<RaceModel, RaceScreenView> {
  public constructor(options: RaceScreenOptions) {
    super(
      // Model factory — called once when the screen is first shown
      () => new RaceModel(),
      // View factory — receives the model instance
      (model) =>
        new RaceScreenView(model, {
          tandem: options.tandem.createTandem("view"),
        }),
      optionize<RaceScreenOptions, EmptySelfOptions, ScreenOptions>()(
        {
          backgroundColorProperty: BrachistochroneColors.backgroundColorProperty,
          createKeyboardHelpNode: () => new RaceKeyboardHelpContent(),
          homeScreenIcon: createRaceIcon(),
          navigationBarIcon: createRaceIcon(),
        },
        options,
      ),
    );
  }
}

/**
 * CycloidScreen.ts
 *
 * The top-level Screen component. It wires together the model and view
 * factories and passes screen-level options (name, background color, tandem)
 * to the parent Screen class.
 *
 * Registered in the screens array in src/main.ts. Its home-screen and navigation-bar
 * icons come from createCycloidIcon() in src/common/BrachistochroneScreenIcons.ts
 * (see doc/multi-screen.md).
 */
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { ScreenOptions } from "scenerystack/sim";
import { Screen } from "scenerystack/sim";
import type { Tandem } from "scenerystack/tandem";
import BrachistochroneColors from "../BrachistochroneColors.js";
import { createCycloidIcon } from "../common/BrachistochroneScreenIcons.js";
import { CycloidModel } from "./model/CycloidModel.js";
import { CycloidKeyboardHelpContent } from "./view/CycloidKeyboardHelpContent.js";
import { CycloidScreenView } from "./view/CycloidScreenView.js";

// Require tandem to be explicit — accidental omission would break PhET-iO.
type CycloidScreenOptions = ScreenOptions & { tandem: Tandem };

export class CycloidScreen extends Screen<CycloidModel, CycloidScreenView> {
  public constructor(options: CycloidScreenOptions) {
    super(
      // Model factory — called once when the screen is first shown
      () => new CycloidModel(),
      // View factory — receives the model instance
      (model) =>
        new CycloidScreenView(model, {
          tandem: options.tandem.createTandem("view"),
        }),
      optionize<CycloidScreenOptions, EmptySelfOptions, ScreenOptions>()(
        {
          backgroundColorProperty: BrachistochroneColors.backgroundColorProperty,
          createKeyboardHelpNode: () => new CycloidKeyboardHelpContent(),
          homeScreenIcon: createCycloidIcon(),
          navigationBarIcon: createCycloidIcon(),
        },
        options,
      ),
    );
  }
}

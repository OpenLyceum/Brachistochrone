/**
 * ShapeScreen.ts
 *
 * The top-level Screen component. It wires together the model and view
 * factories and passes screen-level options (name, background color, tandem)
 * to the parent Screen class.
 *
 * Registered in the screens array in src/main.ts. Its home-screen and navigation-bar
 * icons come from createShapeIcon() in src/common/BrachistochroneScreenIcons.ts
 * (see doc/multi-screen.md).
 */
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { ScreenOptions } from "scenerystack/sim";
import { Screen } from "scenerystack/sim";
import type { Tandem } from "scenerystack/tandem";
import BrachistochroneColors from "../BrachistochroneColors.js";
import { createShapeIcon } from "../common/BrachistochroneScreenIcons.js";
import { ShapeModel } from "./model/ShapeModel.js";
import { ShapeKeyboardHelpContent } from "./view/ShapeKeyboardHelpContent.js";
import { ShapeScreenView } from "./view/ShapeScreenView.js";

// Require tandem to be explicit — accidental omission would break PhET-iO.
type ShapeScreenOptions = ScreenOptions & { tandem: Tandem };

export class ShapeScreen extends Screen<ShapeModel, ShapeScreenView> {
  public constructor(options: ShapeScreenOptions) {
    super(
      // Model factory — called once when the screen is first shown
      () => new ShapeModel(),
      // View factory — receives the model instance
      (model) =>
        new ShapeScreenView(model, {
          tandem: options.tandem.createTandem("view"),
        }),
      optionize<ShapeScreenOptions, EmptySelfOptions, ScreenOptions>()(
        {
          backgroundColorProperty: BrachistochroneColors.backgroundColorProperty,
          createKeyboardHelpNode: () => new ShapeKeyboardHelpContent(),
          homeScreenIcon: createShapeIcon(),
          navigationBarIcon: createShapeIcon(),
        },
        options,
      ),
    );
  }
}

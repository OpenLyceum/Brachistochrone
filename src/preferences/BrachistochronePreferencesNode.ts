/**
 * BrachistochronePreferencesNode.ts
 *
 * Custom preferences UI shown in Preferences → Simulation. Add controls here
 * when the sim gains sim-specific preferences. The empty shell still wraps content
 * in BrachistochronePanel so the shared panel toolkit stays reachable.
 */
import { Bounds2 } from "scenerystack/dot";
import { VBox } from "scenerystack/scenery";
import type { Tandem } from "scenerystack/tandem";
import BrachistochroneNamespace from "../BrachistochroneNamespace.js";
import { BrachistochronePanel } from "../common/BrachistochronePanel.js";
import type { BrachistochronePreferencesModel } from "./BrachistochronePreferencesModel.js";

export class BrachistochronePreferencesNode extends VBox {
  public constructor(_preferencesModel: BrachistochronePreferencesModel, _tandem?: Tandem) {
    // Pattern for a preference control (skill: scenerystack-preferences). The dialog is
    // always white, so use the controlSurface colors, not textColorProperty.
    //
    //   const prefStrings = StringManager.getInstance().getPreferences();
    //   const showGridCheckbox = new Checkbox(
    //     preferencesModel.showGridProperty,
    //     new Text(prefStrings.showGridStringProperty, {
    //       font: new PhetFont(14),
    //       fill: BrachistochroneColors.controlSurfaceTextColorProperty,
    //     }),
    //     {
    //       // Shared slider / NumberControl / checkbox bundles live in BrachistochroneControlOptions.ts:
    //       // copy the template's src/common/*ControlOptions.ts and apply the Brachistochrone prefix.
    //       checkboxColor: BrachistochroneColors.controlSurfaceTextColorProperty,
    //       checkboxColorBackground: BrachistochroneColors.controlSurfaceColorProperty,
    //       ...(tandem && { tandem: tandem.createTandem("showGridCheckbox") }),
    //     },
    //   );
    //
    // Add showGridCheckbox to the content children below.
    const content = new VBox({
      align: "left",
      spacing: 12,
      children: [],
    });
    // Keyboard focus highlights need finite bounds even when the Simulation tab has no controls.
    if (content.children.length === 0) {
      content.localBounds = Bounds2.rect(0, 0, 1, 1);
    }
    // Transparent / borderless so the Preferences dialog stays visually empty.
    const panel = new BrachistochronePanel(content, {
      fill: "transparent",
      stroke: null,
      xMargin: 0,
      yMargin: 0,
    });
    super({
      align: "left",
      spacing: 12,
      children: [panel],
    });
  }
}

BrachistochroneNamespace.register("BrachistochronePreferencesNode", BrachistochronePreferencesNode);

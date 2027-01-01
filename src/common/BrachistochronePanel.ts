/**
 * BrachistochronePanel.ts
 *
 * A pre-themed Panel that automatically uses BrachistochroneColors for background and
 * border. Use this for all control panels and info boxes in the sim so that
 * default / projector mode switching is handled automatically.
 *
 * ── Basic usage ───────────────────────────────────────────────────────────────
 *
 *   import { BrachistochronePanel } from "../../common/BrachistochronePanel.js";
 *   import { VBox, Text } from "scenerystack/scenery";
 *
 *   const content = new VBox({
 *     children: [ new Text("label"), slider ],
 *     spacing: 8,
 *   });
 *   const panel = new BrachistochronePanel(content);
 *
 * ── Overriding defaults ───────────────────────────────────────────────────────
 *
 *   // Wider margins, sharper corners, custom stroke
 *   const panel = new BrachistochronePanel(content, { xMargin: 20, cornerRadius: 0 });
 *
 *   // Transparent background (decorative border only)
 *   const panel = new BrachistochronePanel(content, { fill: "transparent" });
 */

import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { Node } from "scenerystack/scenery";
import { Panel, type PanelOptions } from "scenerystack/sun";
import BrachistochroneColors from "../BrachistochroneColors.js";
import { PANEL_CORNER_RADIUS } from "../BrachistochroneConstants.js";

/** @public */
export type BrachistochronePanelOptions = PanelOptions;

/** Pre-themed Panel wrapper for control panels and info boxes. @public */
export class BrachistochronePanel extends Panel {
  public constructor(content: Node, providedOptions?: BrachistochronePanelOptions) {
    const options = optionize<BrachistochronePanelOptions, EmptySelfOptions, PanelOptions>()(
      {
        fill: BrachistochroneColors.panelBackgroundColorProperty,
        stroke: BrachistochroneColors.panelBorderColorProperty,
        cornerRadius: PANEL_CORNER_RADIUS,
        xMargin: 12,
        yMargin: 10,
      },
      providedOptions,
    );
    super(content, options);
  }
}

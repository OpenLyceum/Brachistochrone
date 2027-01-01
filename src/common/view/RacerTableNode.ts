/**
 * RacerTableNode.ts
 *
 * Length and time of each track, in the color of its bead.
 */

import { DerivedProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { toFixed } from "scenerystack/dot";
import { GridBox } from "scenerystack/scenery";
import { CONTROL_PANEL_WIDTH, FONTS } from "../../BrachistochroneConstants.js";
import { StringManager } from "../../i18n/StringManager.js";
import { createText } from "./createText.js";
import type { Racer } from "./Racer.js";

const COLUMN_GAP = 8;
const NAME_WIDTH = 86;
const VALUE_WIDTH = (CONTROL_PANEL_WIDTH - 24 - NAME_WIDTH - 2 * COLUMN_GAP) / 2;
/** Shown in place of a value the student has yet to find out. */
const UNKNOWN = "?";

/** Lives as long as its screen, so it has no dispose. */
export class RacerTableNode extends GridBox {
  /** @param areTimesShownProperty - false while the times would give away the winner */
  public constructor(racers: readonly Racer[], areTimesShownProperty: TReadOnlyProperty<boolean>) {
    const strings = StringManager.getInstance().getCommonStrings();
    const heading = (string: TReadOnlyProperty<string>, width: number) =>
      createText(string, width, { font: FONTS.SMALL });
    super({
      xSpacing: COLUMN_GAP,
      ySpacing: 4,
      xAlign: "left",
      rows: [
        [
          heading(strings.trackColumnStringProperty, NAME_WIDTH),
          heading(strings.lengthColumnStringProperty, VALUE_WIDTH),
          heading(strings.timeColumnStringProperty, VALUE_WIDTH),
        ],
        ...racers.map((racer) => {
          const value = (select: "length" | "duration", isKnownProperty: TReadOnlyProperty<boolean>) =>
            createText(
              new DerivedProperty([racer.pathProperty, isKnownProperty], (path, isKnown) =>
                isKnown ? toFixed(path[select], 2) : UNKNOWN,
              ),
              VALUE_WIDTH,
              { fill: racer.color },
            );
          return [
            createText(racer.name, NAME_WIDTH, { fill: racer.color }),
            value("length", racer.isShownProperty),
            value("duration", DerivedProperty.and([racer.isShownProperty, areTimesShownProperty])),
          ];
        }),
      ],
    });
  }
}

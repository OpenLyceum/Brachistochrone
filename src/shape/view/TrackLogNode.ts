/**
 * TrackLogNode.ts
 *
 * A table of recorded tracks, so that length and time can be compared.
 */

import { toFixed } from "scenerystack/dot";
import { GridBox, type Node, Text } from "scenerystack/scenery";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { CONTROL_PANEL_WIDTH, FONTS } from "../../BrachistochroneConstants.js";
import { createText } from "../../common/view/createText.js";
import { StringManager } from "../../i18n/StringManager.js";
import type { ShapeModel } from "../model/ShapeModel.js";

const COLUMN_GAP = 8;
const COLUMN_WIDTH = (CONTROL_PANEL_WIDTH - 24 - 2 * COLUMN_GAP) / 3;

/** Lives as long as its screen, so it has no dispose. */
export class TrackLogNode extends GridBox {
  public constructor(model: ShapeModel) {
    const common = StringManager.getInstance().getCommonStrings();
    super({ xSpacing: COLUMN_GAP, ySpacing: 3, xAlign: "left", minContentWidth: COLUMN_WIDTH });
    const headings = [
      StringManager.getInstance().getShapeStrings().recordedColumnStringProperty,
      common.lengthColumnStringProperty,
      common.timeColumnStringProperty,
    ].map((heading) => createText(heading, COLUMN_WIDTH, { font: FONTS.SMALL }));
    let cells: Node[] = [];
    model.logProperty.link((log) => {
      const oldCells = cells;
      const rows = log.map(({ number, track }) =>
        [`${number}`, toFixed(track.length, 2), toFixed(track.duration, 2)].map(
          (value) =>
            new Text(value, {
              font: FONTS.LABEL,
              fill: BrachistochroneColors.textColorProperty,
              maxWidth: COLUMN_WIDTH,
            }),
        ),
      );
      cells = rows.flat();
      this.rows = [headings, ...rows];
      for (const cell of oldCells) {
        cell.dispose();
      }
    });
  }
}

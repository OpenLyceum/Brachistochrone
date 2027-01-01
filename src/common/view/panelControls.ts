/**
 * panelControls.ts
 *
 * Factories for the controls every screen's panel uses, so they share fonts,
 * colors, sizing and accessibility wiring.
 */

import type { Property, TReadOnlyProperty } from "scenerystack/axon";
import { type Node, Text, VBox } from "scenerystack/scenery";
import { type AquaRadioButtonGroupItem, Checkbox, VerticalAquaRadioButtonGroup } from "scenerystack/sun";
import BrachistochroneColors from "../../BrachistochroneColors.js";
import { CONTROL_PANEL_WIDTH, CONTROL_SPACING, FONTS } from "../../BrachistochroneConstants.js";

/** Width available to content inside a control panel. */
const PANEL_CONTENT_WIDTH = CONTROL_PANEL_WIDTH - 24;

export function createCheckbox(
  property: Property<boolean>,
  label: TReadOnlyProperty<string>,
  helpText: TReadOnlyProperty<string>,
): Checkbox {
  const text = new Text(label, {
    font: FONTS.LABEL,
    fill: BrachistochroneColors.textColorProperty,
    maxWidth: PANEL_CONTENT_WIDTH - 40,
  });
  return new Checkbox(property, text, {
    boxWidth: 16,
    checkboxColor: BrachistochroneColors.textColorProperty,
    checkboxColorBackground: BrachistochroneColors.panelBackgroundColorProperty,
    accessibleName: label,
    accessibleHelpText: helpText,
  });
}

export function createRadioGroup<T>(
  property: Property<T>,
  items: ReadonlyArray<{ value: T; label: TReadOnlyProperty<string> }>,
  accessibleName: TReadOnlyProperty<string>,
  helpText: TReadOnlyProperty<string>,
): VerticalAquaRadioButtonGroup<T> {
  const groupItems: AquaRadioButtonGroupItem<T>[] = items.map((item) => ({
    value: item.value,
    createNode: () =>
      new Text(item.label, {
        font: FONTS.LABEL,
        fill: BrachistochroneColors.textColorProperty,
        maxWidth: PANEL_CONTENT_WIDTH - 30,
      }),
    options: { accessibleName: item.label },
  }));
  return new VerticalAquaRadioButtonGroup(property, groupItems, {
    spacing: 4,
    radioButtonOptions: { radius: 7 },
    accessibleName,
    accessibleHelpText: helpText,
  });
}

/** Bold section heading inside a panel. */
export function createHeading(label: TReadOnlyProperty<string>): Text {
  return new Text(label, {
    font: FONTS.TITLE,
    fill: BrachistochroneColors.accentColorProperty,
    maxWidth: PANEL_CONTENT_WIDTH,
  });
}

/** Stacks panel rows with the shared spacing. */
export function panelColumn(children: Node[]): VBox {
  return new VBox({ spacing: CONTROL_SPACING, align: "left", children });
}

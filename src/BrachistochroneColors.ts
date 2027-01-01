/**
 * BrachistochroneColors.ts
 *
 * Defines all dynamic colors for the simulation using ProfileColorProperty.
 *
 * Each color has two profiles:
 *   - "default"   — used in standard (dark) mode
 *   - "projector" — used when the user enables Projector Mode in Preferences
 *
 * SceneryStack switches profiles automatically; no manual toggling is needed.
 *
 * ── Usage ─────────────────────────────────────────────────────────────────────
 * Import BrachistochroneColors and pass properties directly to Node's fillProperty or
 * strokeProperty options:
 *
 *   import BrachistochroneColors from "../../BrachistochroneColors.js";
 *
 *   new Rectangle( 0, 0, 100, 50, {
 *     fillProperty: BrachistochroneColors.backgroundColorProperty,
 *   });
 *
 * ── How to add a color ────────────────────────────────────────────────────────
 * Add a new ProfileColorProperty entry to the BrachistochroneColors object below.
 * Always provide both "default" and "projector" values.
 */
import { ProfileColorProperty } from "scenerystack/scenery";
import BrachistochroneNamespace from "./BrachistochroneNamespace.js";

const BrachistochroneColors = {
  /**
   * Background color for the simulation screen.
   * Deep navy in default mode; white in projector mode.
   */
  backgroundColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "background", {
    default: "#1a1a2e",
    projector: "#ffffff",
  }),

  /**
   * Primary accent color for highlights, selected items, and key UI elements.
   * Sky blue in default mode; dark navy in projector mode.
   */
  accentColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "accent", {
    default: "#4fc3f7",
    projector: "#1a1a2e",
  }),

  /**
   * Background fill for control panels and dialogs.
   * Deep blue in default mode; light gray in projector mode.
   */
  panelBackgroundColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "panelBackground", {
    default: "#16213e",
    projector: "#f5f5f5",
  }),

  /**
   * Border/stroke color for control panels and dialogs.
   * Teal-navy in default mode; medium gray in projector mode.
   */
  panelBorderColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "panelBorder", {
    default: "#0f3460",
    projector: "#999999",
  }),

  /**
   * Text color for labels, readouts, and general UI text.
   * Near-white in default mode; near-black in projector mode.
   */
  textColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "text", {
    default: "#e0e0e0",
    projector: "#1a1a1a",
  }),

  // ── Play area ─────────────────────────────────────────────────────────────────

  /** Background of a view or graph. */
  windowBackgroundColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "windowBackground", {
    default: "#0d1526",
    projector: "#fafafa",
  }),

  /** Grid lines of a graph. */
  graphGridColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "graphGrid", {
    default: "#2c3a57",
    projector: "#dddddd",
  }),

  /** Frame and axis lines of a graph. */
  graphAxisColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "graphAxis", {
    default: "#8a97b1",
    projector: "#555555",
  }),

  /** Outline of beads, bends and the finish, to set them off from any track. */
  markerOutlineColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "markerOutline", {
    default: "#10101c",
    projector: "#ffffff",
  }),

  /** Letter on a bend. */
  markerLabelColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "markerLabel", {
    default: "#10101c",
    projector: "#ffffff",
  }),

  /** Track A. */
  trackAColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "trackA", {
    default: "#ff8a65",
    projector: "#bf360c",
  }),

  /** Track B, and the track the student shapes. */
  trackBColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "trackB", {
    default: "#4dd0e1",
    projector: "#00707c",
  }),

  /** The straight ramp. */
  rampColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "ramp", {
    default: "#b0bec5",
    projector: "#546e7a",
  }),

  /** The fastest track, a cycloid. */
  fastestColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "fastest", {
    default: "#ffd54f",
    projector: "#9a5b00",
  }),

  /** The latest recorded track. */
  recordedTrackColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "recordedTrack", {
    default: "#9fa8da",
    projector: "#3949ab",
  }),

  /** The rolling circle that traces the fastest track. */
  circleColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "circle", {
    default: "#ce93d8",
    projector: "#7b1fa2",
  }),

  /** The finish. */
  finishColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "finish", {
    default: "#aed581",
    projector: "#33691e",
  }),

  /** Status text for a correct answer. */
  successColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "success", {
    default: "#aed581",
    projector: "#33691e",
  }),

  /** Status text for an answer to reconsider. */
  warningColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "warning", {
    default: "#ffb74d",
    projector: "#bf360c",
  }),

  // ── Light control surfaces ───────────────────────────────────────────────────
  // White chrome (combo boxes, flat push buttons, editable input fields) stays light
  // in both profiles; its text stays dark. Same values in default and projector mode,
  // but defined here so every color lives in one themeable place.

  /** Fill of light control surfaces: combo-box button/list, editable input fields. */
  controlSurfaceColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "controlSurface", {
    default: "#ffffff",
    projector: "#ffffff",
  }),

  /** Fill of a disabled control surface (grayed-out editable input field). */
  controlSurfaceDisabledColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "controlSurfaceDisabled", {
    default: "#cccccc",
    projector: "#cccccc",
  }),

  /** Text on light control surfaces: combo items, flat-button labels, field values, preferences. */
  controlSurfaceTextColorProperty: new ProfileColorProperty(BrachistochroneNamespace, "controlSurfaceText", {
    default: "#1a1a1a",
    projector: "#1a1a1a",
  }),
};

export default BrachistochroneColors;

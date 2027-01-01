/**
 * BrachistochroneConstants.ts
 *
 * Every named numeric constant shared across the simulation. Layout values are
 * in screen pixels; model values carry their units in the comments.
 *
 * Positions are (x, depth): meters to the right of the start and meters below it.
 */

import { Bounds2, Range, Vector2 } from "scenerystack/dot";
import { PhetFont } from "scenerystack/scenery-phet";
import BrachistochroneNamespace from "./BrachistochroneNamespace.js";

// ── Layout / chrome (screen pixels) ───────────────────────────────────────────

/** Margin between the screen edge and edge-anchored controls (e.g. Reset All). */
export const SCREEN_VIEW_MARGIN = 20;

/** Corner radius shared by control panels and dialogs. */
export const PANEL_CORNER_RADIUS = 6;

/** Width of the control panel on the right of every screen. */
export const CONTROL_PANEL_WIDTH = 236;

/** Width left of the control panel. */
export const PLAY_AREA_WIDTH = 728;

/** Vertical spacing between rows of a control panel. */
export const CONTROL_SPACING = 7;

export const FONTS = {
  TITLE: new PhetFont({ size: 14, weight: "bold" }),
  LABEL: new PhetFont(13),
  SMALL: new PhetFont(11),
} as const;

// ── Physics ──────────────────────────────────────────────────────────────────

/** Gravitational acceleration (m/s²). */
export const GRAVITY = 9.81;

/** Simulated seconds per real second in slow motion. */
export const SLOW_MOTION_FACTOR = 0.25;

/** Time covered by one press of a step button (s). */
export const STEP_BUTTON_TIME = 0.05;

// ── Tracks ───────────────────────────────────────────────────────────────────

/** Region shown in the track window (m). */
export const WINDOW_BOUNDS = new Bounds2(-0.4, -0.35, 6.4, 3.35);

/** Finish of the tracks on the first two screens, and where the movable one starts. */
export const FINISH_DEFAULT = new Vector2(5, 2);

/** Bends stay below the start, because a bead at the height of the start has no speed. */
export const BEND_DEPTH_RANGE = new Range(0.1, 3.2);

/** Places of the five bends, as fractions of the horizontal distance. Close together where the fastest track is steep. */
export const BEND_FRACTIONS = [0.08, 0.22, 0.4, 0.6, 0.8] as const;

// ── Race ─────────────────────────────────────────────────────────────────────

/** Dragged points stay on this grid (m). */
export const DRAG_GRID = 0.05;
/** Arrow-key step of dragged points (m); Shift moves by one grid step. */
export const DRAG_KEYBOARD_STEP = 0.1;
/** Region for the bend of each track (m). */
export const RACE_BEND_BOUNDS = new Bounds2(0.25, 0.1, 4.75, 3.2);
/** On the straight line from start to finish. */
export const RACE_BEND_A_DEFAULT = new Vector2(2.5, 1);
export const RACE_BEND_B_DEFAULT = new Vector2(2, 1.6);

// ── Shape ────────────────────────────────────────────────────────────────────

/** A tie with the ramp: at least this much longer (m), and equal in time within this much (s). */
export const BREAK_EVEN_MIN_EXTRA_LENGTH = 0.1;
export const BREAK_EVEN_TIME_TOLERANCE = 0.02;
/** How much longer than the ramp a track must be for the second goal (%). */
export const LONGER_GOAL_PERCENT = 10;
/** Largest time over the fastest possible that still meets the third goal (%). */
export const NEAR_FASTEST_PERCENT = 2;
/** Tracks kept in the log. */
export const TRACK_LOG_CAPACITY = 4;

// ── Cycloid ──────────────────────────────────────────────────────────────────

/** Region for the movable finish (m). */
export const FINISH_BOUNDS = new Bounds2(2, 0.5, 6, 3);
/** The finish counts as the lowest point if distance ÷ drop is this close to π/2. */
export const LEVEL_RATIO_TOLERANCE = 0.02;

BrachistochroneNamespace.register("BrachistochroneConstants", {
  SCREEN_VIEW_MARGIN,
  PANEL_CORNER_RADIUS,
  CONTROL_PANEL_WIDTH,
});

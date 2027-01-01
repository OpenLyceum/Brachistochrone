/**
 * BrachistochroneScreenIcons.ts
 *
 * Programmatic home-screen / navigation-bar icons for each screen, drawn on the
 * standard 548 × 373 canvas with BrachistochroneColors.
 */

import { Vector2 } from "scenerystack/dot";
import { Shape } from "scenerystack/kite";
import { Circle, Line, Node, Path, Rectangle } from "scenerystack/scenery";
import { ScreenIcon } from "scenerystack/sim";
import BrachistochroneColors from "../BrachistochroneColors.js";

const W = 548;
const H = 373;
const TRACK_WIDTH = 16;
const START = new Vector2(60, 60);
const FINISH = new Vector2(490, 250);

type Color = typeof BrachistochroneColors.trackAColorProperty;

function iconFrom(...children: Node[]): ScreenIcon {
  const background = new Rectangle(0, 0, W, H, { fill: BrachistochroneColors.backgroundColorProperty });
  return new ScreenIcon(new Node({ children: [background, ...children], clipArea: Shape.rect(0, 0, W, H) }), {
    maxIconWidthProportion: 1,
    maxIconHeightProportion: 1,
    fill: BrachistochroneColors.backgroundColorProperty,
  });
}

function track(points: readonly Vector2[], stroke: Color): Path {
  const shape = new Shape().moveToPoint(START);
  for (const point of points) {
    shape.lineToPoint(point);
  }
  return new Path(shape, { stroke, lineWidth: TRACK_WIDTH, lineJoin: "round", lineCap: "round" });
}

function bead(center: Vector2, fill: Color): Circle {
  return new Circle(30, { translation: center, fill });
}

export function createRaceIcon(): ScreenIcon {
  const bend = new Vector2(190, 300);
  return iconFrom(
    track([FINISH], BrachistochroneColors.trackAColorProperty),
    track([bend, FINISH], BrachistochroneColors.trackBColorProperty),
    bead(START.blend(FINISH, 0.4), BrachistochroneColors.trackAColorProperty),
    bead(bend.blend(FINISH, 0.35), BrachistochroneColors.trackBColorProperty),
  );
}

export function createShapeIcon(): ScreenIcon {
  const bends = [new Vector2(110, 190), new Vector2(200, 275), new Vector2(330, 305)];
  return iconFrom(
    track([...bends, FINISH], BrachistochroneColors.trackBColorProperty),
    ...bends.map((bend) => bead(bend, BrachistochroneColors.trackBColorProperty)),
  );
}

export function createCycloidIcon(): ScreenIcon {
  const radius = 115;
  const start = new Vector2(50, 60);
  const pointAt = (angle: number) => start.plusXY(radius * (angle - Math.sin(angle)), radius * (1 - Math.cos(angle)));
  const curve = new Shape().moveToPoint(start);
  for (let angle = 0; angle <= 4.6; angle += 0.1) {
    curve.lineToPoint(pointAt(angle));
  }
  const beadAngle = 2.3;
  const center = start.plusXY(radius * beadAngle, radius);
  const circle = { stroke: BrachistochroneColors.circleColorProperty, lineWidth: 9 };
  return iconFrom(
    new Line(0, start.y, W, start.y, { stroke: BrachistochroneColors.graphAxisColorProperty, lineWidth: 6 }),
    new Circle(radius, { translation: center, ...circle }),
    new Line(center, pointAt(beadAngle), circle),
    new Path(curve, { stroke: BrachistochroneColors.fastestColorProperty, lineWidth: TRACK_WIDTH, lineCap: "round" }),
    bead(pointAt(beadAngle), BrachistochroneColors.fastestColorProperty),
  );
}

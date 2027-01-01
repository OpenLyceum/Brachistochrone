# AGENTS.md — Brachistochrone

Sim-specific context for AI assistants. General SceneryStack guidance: [OpenLyceum/.github/AGENTS.md](https://github.com/OpenLyceum/.github/blob/main/AGENTS.md).
Physics for educators: [doc/model.md](doc/model.md). Architecture, design decisions and test coverage: [doc/implementation-notes.md](doc/implementation-notes.md).

## Project

Brachistochrone (`brachistochrone`) has three screens: Race, Shape, and Cycloid. On each, beads slide from rest down frictionless tracks that share a start and a finish.

## Key files

| File | Purpose |
|---|---|
| `src/BrachistochroneConstants.ts` | Ranges, defaults and tolerances |
| `src/common/model/PolylineDescent.ts` | Exact motion along straight pieces of track |
| `src/common/model/CycloidDescent.ts` | The fastest track between two points |
| `src/common/model/RaceClock.ts` | Time since release; starts, stops and announces a race |
| `src/common/model/rounding.ts` | Rounding shared by displays and judgments |
| `src/common/view/TrackScreenView.ts` | Layout shared by all three screens |
| `src/common/view/Racer.ts` | Name, color and path of one bead, used by every part of a screen |
| `src/common/view/BendHandleNode.ts` | Bend that moves up and down; a slider to the keyboard |
| `src/common/view/DragPointNode.ts` | Point that moves in two dimensions |
| `src/race/model/RaceModel.ts` | Two tracks with one bend each, and the predicted winner |
| `src/shape/model/ShapeModel.ts` | Five-bend track, goals and log |
| `src/cycloid/model/CycloidModel.ts` | Movable finish, prediction, and when the fastest track is shown |

## Accessibility

- Race times stay out of the table, the bars and the screen summary until the last bead arrives.
- The fastest track on Cycloid stays out of every description while it is hidden, including the spoken steps and the finish message.

## Testing

Run the unit and leak tests with `npm test`, and fuzz with a few seeds: `FUZZ_SEED=n FUZZ_PORT=<free port> npm run test:fuzz:quick`.

## Traps

- **Points are (x, depth).** Depth grows downward in the model as well as on the screen, so the transform does not flip y.
- **Every point after the start must be below it.** A bead released from rest has no speed at the height of the start. `PolylineDescent` throws otherwise, and `BEND_DEPTH_RANGE` keeps the handles clear of it.
- **Don't integrate ds/v numerically.** It is singular at the start. Straight pieces have an exact time.
- **`BEND_FRACTIONS` are bunched near the start on purpose.** With these, the best five-bend track is about 1% slower than the cycloid. The "within 2%" goal depends on it.
- **A bend handle's slider value is minus the depth,** so that Up raises the bend.
- **Judge with `displayedTime` and `displayedPercentOver`,** so that a verdict never contradicts the numbers on screen.
- **Call `clock.rewind()` when a track changes.** The clock cannot tell from the duration alone.
- The Simulation preferences tab is empty; `BrachistochronePreferencesNode` gives its content 1 × 1 bounds so keyboard focus highlights do not assert.

## Compliance carve-outs

None yet.

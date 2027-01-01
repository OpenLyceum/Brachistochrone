# Implementation notes — Brachistochrone

Developer-facing notes for `brachistochrone`. The physics and every configured number are described for educators in
[model.md](model.md).

## Architecture

```
src/
  common/model/    DescentPath (what a race needs from a track), PolylineDescent, CycloidDescent, RaceClock
  common/view/     TrackScreenView and its parts: track window, time bars, time controls, racer table, handles
  race/            RaceModel; two draggable bends and the prediction of the winner
  shape/           ShapeModel; five bends, goals, log of recorded tracks
  cycloid/         CycloidModel; movable finish, rolling circle, prediction
```

- Each screen describes its beads as `Racer` objects (name, color, path, piece times, whether shown). The bars, table, beads and
  spoken steps all read the same objects, so hiding a racer hides it everywhere.
- Each screen has a `*Descriptions.ts` module, or builds its text in the summary, from model Properties.

## Key design decisions

- **Exact motion.** `PolylineDescent` uses constant acceleration on each piece and `CycloidDescent` the closed form, so beads
  are placed from the time alone. Stepping backward and slow motion need no history.
- **Shared clock.** `RaceClock` clamps the time to the race, stops when the last bead arrives, and emits `finishedEmitter` only after
  all derived Properties are up to date, so the spoken result is complete.
- **Predictions are kept honest.** On Race the choice is submitted when the beads leave the start, whether by Play or by a step button. Changing a
  track withdraws it. On Cycloid, moving the finish withdraws the prediction and hides the fastest track again.
- **Judgments use displayed numbers** (`rounding.ts`).
- **Handles** are hollow so that they are not mistaken for beads, and beads are not pickable so that they never block a handle.
- **Time axis.** `TimeBarsNode` picks the shortest of four axes that holds the slowest bead.
- **Lifetime.** View nodes live as long as the sim and have no `dispose`. The models define one and are in the leak suite.

## Testing

- `tests/common/model/descents.test.ts` checks energy conservation, the textbook time for a ramp, convergence of fine pieces to
  the cycloid from above, and that no five-bend track on a coarse grid beats the cycloid, for finishes over the whole region.
- `tests/common/model/RaceClock.test.ts` covers the start, end, steps and slow motion.
- `tests/{race,shape,cycloid}/model` cover outcomes and ties, whether the goals can be reached, and the course of the cycloid at every
  place the finish can take.
- `tests/memory-leak.test.ts` covers the models.
- Fuzz with a free port: `FUZZ_SEED=n FUZZ_PORT=5299 npm run test:fuzz:quick`.

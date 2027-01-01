# Model — Brachistochrone

Educator-facing description of what this simulation models. For the code, see
[implementation-notes.md](implementation-notes.md).

## Overview

A bead slides from rest down a track to a finish that is lower and off to one side. Which track gets it there first? The
straight one is shortest, but it is not the fastest. Students should leave able to

- explain how a longer track can take less time, by comparing average speeds;
- say why every bead passes the finish at the same speed, whatever its track;
- find the point where a deeper track stops paying for its extra length;
- predict whether the fastest track dips below the finish, from the ratio of distance to drop.

## Physics

With no friction, energy conservation fixes the speed at each depth below the start: v = √(2 g d), with g = 9.81 m/s².

**Straight pieces.** Along a straight piece the acceleration is constant, so the time on it is its length divided by the mean
of the speeds at its two ends. This is exact. There is no numerical integration in the simulation.

**The fastest track.** The curve of least time between two points (the *brachistochrone*) is a cycloid, the path of a point on a circle
that rolls along the underside of a level line through the start:

- x = r (φ − sin φ) and d = r (1 − cos φ), where φ is the angle the circle has rolled;
- φ = t √(g/r), so the circle that carries the bead rolls at a steady rate;
- the circle's radius r is set by the finish.

Its shape depends only on distance ÷ drop. The cycloid is lowest when the circle has made half a turn, where distance ÷ drop
is π/2, about 1.57. For a larger ratio, the fastest track dips below the finish and climbs back up. Gravity changes the times but not the shape.

## Race

The finish is 5 m across and 2 m down. Each track has one bend, which moves on a 5 cm grid. Track A starts straight (5.39 m,
1.72 s) and track B starts longer but faster (5.59 m, 1.42 s). The prediction is locked in when the beads are released, and the
times appear when the last bead arrives. Times that agree to a hundredth of a second count as a tie.

The bars show the time spent on each piece of a track. On track B the steep first piece gives the bead speed early, which it keeps for the
rest of the way.

## Shape

Five bends, at fixed distances across, move up and down between 0.1 m and 3.2 m below the start. The track begins as the straight
ramp. There are three goals:

| Goal | Met when |
|---|---|
| Longer, but ties the ramp | at least 0.1 m longer, with a time within 0.02 s of the ramp's |
| 10% longer, yet faster | at least 10% longer, with a smaller time |
| Within 2% of the fastest possible | time at most 2% over that of the cycloid |

The third needs a track that drops steeply at first and dips below the finish. The best possible track with these five bends is about 1% slower than
the cycloid.

## Cycloid

The finish moves between 2 m and 6 m across and 0.5 m and 3 m down. Students predict the course of the fastest track from distance ÷ drop,
then check it. A ratio within 0.02 of π/2 counts as level at the finish. They can then shape their own track to see how close it
gets. It never wins.

The bars divide the fastest track at the same distances across as the student's, to show where time is lost.

## Simplifications and assumptions

- The bead is a point that slides without friction or air resistance. A ball that rolls would take longer, by the same factor on every track.
- The bead is threaded on the track like a bead on a wire, so it cannot fly off at a bend.
- At a bend the bead changes direction and keeps its speed, as it would on a wire with small rounded corners.
- Bends stay at least 0.1 m below the start, where a bead released from rest has some speed.

## References

- J. R. Taylor, *Classical Mechanics*, chapter 6 (calculus of variations).
- H. Goldstein, C. Poole, and J. Safko, *Classical Mechanics*, 3rd ed., section 2.2.

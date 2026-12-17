---
game: bridgeshift
title: "200 Hand-Tuned Levels, Zero Ambiguity: Building a Solver for Bridge + Cipher Puzzles"
date: 2026-12-10
summary: "Checking all 200 levels across 8 chapters with a backtracking solver so every board has one unique solution and live hints."
---

When you're asking players to pay for a logic puzzle game, nothing kills trust faster than an ambiguous board—a puzzle where two different bridge layouts both satisfy the rules, leaving you guessing instead of deducing.

BridgeShift has **200 levels across 8 chapters**, and every single one is checked against a constraint-satisfaction backtracking solver so there is one unique solution and zero guesswork.

### Why bridge + cipher puzzles are tricky to verify

In standard Hashiwokakero, a generator only has to worry about node degrees, non-crossing orthogonal bridges, and full graph connectivity.

In BridgeShift, each island's required bridge count is also tied to a Caesar shift (`charToIdx(target) - base mod 26`) that spells a real word. When I expanded the campaign from the early prototype to 200 levels—adding anchored bridges in Chapter 6 and dual sub-networks in Chapters 7 and 8—it was easy for an extra valid bridge arrangement to sneak in if I only eyeballed the layout.

![Level Select showing 8 chapters and 200 levels](../../assets/images/devlogs/bridgeshift/devlog-post2-level-select.png)

*Level Select showing all 8 chapters and 200 levels, with Level 1 ("KEY") solved and Level 2 unlocked.*

### How the solver (and hint engine) works

To keep the catalog honest, I wrote a backtracking solver (`src/solver/solver.ts`) that extracts valid orthogonal raycast neighbors within each sub-network, precomputes their segments, and prunes branches early as soon as a node runs out of incident candidate edges or crosses an existing bridge.

That same solver powers two things:

- **Automated catalog verification:** the test suite runs the solver across all 200 levels in `src/levels/catalog.ts` to verify unique solutions and catch duplicates (currently 15 test files and 532 passing tests).
- **Live in-game hints (`src/solver/hints.ts`):** when you ask for a hint, the engine solves from your *current* board state—respecting the bridges you've already placed—rather than feeding you a canned step from an empty grid.

![Solver-powered hint on Level 2 CAT](../../assets/images/devlogs/bridgeshift/devlog-post2-solver-hint.png)

*Using a Hint on Level 2 ("CAT") solves from the current board state and places a verified bridge, shifting the connected letters live.*

### Where things stand

All 200 levels across the 8 chapters are in place and passing the solver and engine checks. Next, I'll look at the tactile side of the desktop build—how swipe-to-sever bridge cutting, SVG rendering, and audio feedback come together so experimenting on a tricky board feels fast and forgiving.

---
game: bridgeshift
title: "Why Connecting Bridges Shifts Your Letters: Designing BridgeShift's Dual-Rule Core"
date: 2026-12-03
summary: "Locking Hashiwokakero bridge-building and a live Caesar cipher into one feedback loop—from a 233-line HTML prototype to a modular engine."
---

Most logic puzzles ask you to satisfy one set of rules on a grid. With **BridgeShift**, I wanted to see what happens when two classic puzzle mechanics are locked into the same feedback loop: **Hashiwokakero** (bridge-building) and a **live Caesar cipher**.

Every island on the board shows a starting letter and a target bridge count. Connect a bridge between two islands, and both letters shift forward in the alphabet by one step. Add a second bridge, and they shift again. Sever a bridge, and they shift back.

To win a level, you can't just satisfy the graph degrees and keep the network connected—the shifted letters on the islands also have to spell the valid target word.

![Level 1 opening board HCX](../../assets/images/devlogs/bridgeshift/devlog-post1-level1.png)

*Level 1's opening board ("HCX"). Node 1 needs 3 bridges, Node 2 needs 2, and Node 3 needs 1—each bridge shifts the island's letter forward.*

### Why fuse bridges and ciphers?

In standard Hashiwokakero, once you know a node's required bridge count, you're mostly checking local arithmetic and avoiding crossing lines. By tying each island's degree directly to a Caesar shift, the word at the top of the screen becomes a live clue—and sometimes a sanity check.

If you connect two islands and the decoded header suddenly turns into gibberish, you feel it immediately. On the flip side, if you recognize part of a word early, you can work backward to figure out how many bridges an island still needs.

### From a 233-line prototype to a dedicated core

BridgeShift started as a single 233-line HTML file (`cipher-shift-bridges.html`) just to test whether reading a shifting word while drawing orthogonal bridges felt intuitive or overwhelming.

Once the core loop clicked, I split the game into dedicated modules for the cipher math, orthogonal raycasting, planar crossing checks, and graph connectivity validation—backed by automated unit tests so a bridge never quietly breaks a rule or crosses another line.

![Solving Level 1 in BridgeShift](/images/devlogs/bridgeshift/devlog-post1-gameplay.gif)

*Solving Level 1 in the 540x820 desktop window. Connecting two bridges between Nodes 1 and 2 and one bridge to Node 3 shifts "HCX" into "KEY".*

### Where things stand

BridgeShift is currently in pre-launch as I prepare the standalone desktop edition. The core engine and 200-level campaign are in place, and I'm finishing final desktop packaging and capture checks before opening downloads.

Next up, I'll share how I built a backtracking solver to guarantee every one of those 200 levels has a unique solution—and why a puzzle game with ciphers needed a stricter check than a standard bridge generator.

---
game: bridgeshift
title: "Swipe-to-Sever and Tactile Polish: Making Graph Editing Feel Snappy on Desktop"
date: 2026-12-17
summary: "Pointer gestures, line-segment intersection cutting, Dark/Light themes, and procedural Web Audio at v0.0.11."
---

A logic puzzle lives or dies on how fast you can test an idea—and how cleanly you can throw it away when a word stops making sense.

With BridgeShift's rules and 200-level catalog locked in, I spent time refining the tactile layer (`src/ui/gesture.ts`, `src/ui/renderer.ts`, `src/audio/sound.ts`) so mouse-driven graph editing in the 540x820 desktop window feels immediate rather than finicky.

### Drag to connect, swipe to sever

Clicking nodes one by one works, but it slows you down when you're iterating on a dense board. Instead, BridgeShift uses two complementary pointer gestures:

- **Drag** from one island toward an orthogonal neighbor to add or cycle bridges (`single -> double -> clear`).
- **Drag across** an existing bridge segment to sever it cleanly—no hunting for a tiny hitbox or hammering Undo five times.

Under the hood, swipe-to-sever runs segment intersection math (`lineSegmentsIntersect`) against active bridge edges so a quick mouse sweep cuts right through the line you crossed and immediately shifts the connected letters back.

![Mouse drag-to-sever on Level 2](/images/devlogs/bridgeshift/devlog-post3-sever.gif)

*Mouse drag-to-sever on Level 2 in the 540x820 desktop window—sweeping across each bridge clears it and resets the island letters live.*

### Visual clarity, audio, and Dark / Light themes

Because BridgeShift pairs spatial lines with readable letters, visual noise is the enemy. I kept the board on a clean SVG canvas with distinct Dark and Light themes, subtle procedural audio feedback (`src/audio/sound.ts`) when bridges lock or sever, and a brief 1.5s OLAI Digital Studios intro screen (`src/ui/screens/studioIntro.ts`) at startup.

![BridgeShift Light theme on Level 2](../../assets/images/devlogs/bridgeshift/devlog-post3-light-theme.png)

*BridgeShift's Light theme on Level 2, keeping node degrees and cipher letters high-contrast.*

### Where things stand

The desktop UI, gesture pipeline, and theme system are in place at **v0.0.11**. Next up is the final packaging pass for the standalone desktop build ahead of launch.

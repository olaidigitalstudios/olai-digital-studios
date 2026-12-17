---
game: fragma
title: "Designing a Quiet Desk-Toy: Morning Linen, Evening Kiln & Sound"
date: 2026-12-10
summary: "How Morning Studio Linen, Evening Studio, a floor compass plinth, Blueprint peek, and Web Audio chimes shape FRAGMA's table feel."
---

![Level 2 (Traffic Light) in FRAGMA's Evening Studio dark theme, showing four scrambled matte-clay pieces around a subtle compass plinth on a dark slate background.](../../assets/images/devlogs/fragma/post2_traffic_evening_1200x800.png)

A puzzle game you spend twenty quiet minutes with needs to feel comfortable on your eyes and ears—not just clever on paper.

In our first post, we introduced FRAGMA's core loop: rotating dissected matte-clay blocks back into full-color alignment. This time, we want to share the lighting, visual guides, and synthesized audio that shape how the studio table feels during a solve.

### Two Studio Moods: Morning Linen & Evening Kiln

Some players like solving in bright, airy daylight; others prefer a darker desk at night. FRAGMA supports both without changing how pieces read:

- **Morning Studio Linen:** warm oatmeal-linen paper tones with soft slate text and gentle clay shadows.
- **Evening Studio:** a deep twilight slate background with warm bisque text and terracotta accents.

![Level 2 Traffic Light in Morning Studio Linen](../../assets/images/devlogs/fragma/post2_traffic_morning_1200x800.png)

*Level 2 (Traffic Light) in Morning Studio Linen (above) and Evening Studio (top). Unsolved pieces keep their soft clay readability in both palettes without blinding white flashes or neon edges.*

### Orientation Without Clutter: Compass & Blueprint

Rotating 3D blocks in space can get disorienting if you lose track of which way is front. Instead of filling the screen with floating arrows, FRAGMA uses two quiet anchors:

- A **floor compass plinth** beneath every puzzle, with a warm terracotta North marker so you always know how the turntable is oriented.
- A **Blueprint toggle** in the top corner that lets you peek at the assembled target silhouette whenever you want a sanity check.

![Blueprint silhouette peek in Evening Studio](../../assets/images/devlogs/fragma/post2_traffic_evening_blueprint_1200x800.png)

*Toggling Blueprint highlights the assembled target silhouette in place so you can check proportions before rotating the next piece.*

### Subtle Feedback: Chimes, Streaks & Micro-Impulse

When a piece docks into its solved orientation, FRAGMA pairs the color reveal with a soft synthesized two-note chime—generated live via Web Audio with zero prerecorded sound files. Dock several pieces in a row and the chime steps up gently in pitch, alongside a subtle micro-camera impulse that gives each snap a bit of physical weight.

We also added optional high-contrast outlines for inactive unsolved pieces so overlapping clay silhouettes stay distinct when a model has tighter clusters.

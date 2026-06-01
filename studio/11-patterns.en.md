---
id: patterns
title: Patterns
app: studio
audience: client
group: Authoring
order: 45
summary: Building a pattern — how each position maps to a station, and how patterns reach games.
---

# Patterns

A pattern is the bridge between the cards your players punch and the game logic that
scores them. Each row in a pattern maps a *position* (an enigma, a quest, a checkpoint —
depending on the game type) to one or more *stations* (concrete points on the ground).

For the concepts of cards, patterns and team play, see [Cards & patterns](doc:cards-and-patterns).

## Station correspondences {#patterns.assignments}
Each row pins a position to one or more stations. A station is a real reader: punching
its card at the right position counts; the wrong position doesn't. The same pattern can
be reused across scenarios that share its shape.

## Sending a pattern to the playground
Patterns are pulled by the playground at sync time. Editing a pattern bumps its version
so a paired playground will pick up the change on its next cycle — no on-site action
required.

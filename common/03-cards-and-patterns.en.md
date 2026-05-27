---
id: cards-and-patterns
title: Cards & patterns
app: common
audience: all
group: Concepts
order: 30
summary: How RFID cards, chips and patterns connect a physical punch to game logic.
---

# Cards & patterns

A **card** (or chip) is a physical RFID token a player punches against a reader. A
**pattern** maps those punches to game meaning — which quest, enigma or checkpoint a
given card corresponds to.

## Patterns are nested {#concepts.pattern-shape}
A pattern is stored as a nested structure of an index plus per-position assignments.
Game logic must read the *flattened* routing rather than the raw stored shape, otherwise
punches won't match the expected targets.

## Team play {#concepts.team-chips}
In team mode, members punch with their **own** chips rather than a single shared key, so
a team's activity is the union of all its members' cards.

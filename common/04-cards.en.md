---
id: cards
title: Cards
app: common
audience: all
group: Concepts
order: 35
summary: How cards (and chips) are registered, organised, and reach the playground.
---

# Cards

A **card** is a physical RFID token a player punches against a reader. Each card has a
unique identifier the system records as `key_id`. Cards are listed and managed in
**Cards** (admin) or **My Cards** (client) in the studio, and in **Cards & Patterns** on
the playground.

## Registering a card {#cards.register}
A card becomes known to the system the first time it's punched on a paired reader. Once
known, you can label it (a friendly name), assign it to a client, and group it with
others into a pool. The studio is the source of truth — the playground pulls the latest
list at sync time and can also register cards offline that report back later.

## Cards and patterns {#cards.vs-patterns}
A card is *who* is playing; a [pattern](doc:cards-and-patterns) is *what their punches
mean*. The same card can take part in different patterns across scenarios. For team
play, see [team chips](doc:cards-and-patterns#concepts.team-chips).

---
id: scenarios
title: Scenarios
app: common
audience: all
group: Concepts
order: 25
summary: What a scenario is, how it's edited, and how it reaches the playground.
---

# Scenarios

A **scenario** is one playable configuration of a game type — its story, media, text,
typography, scoring options, and game-specific data (enigmas, quests, checkpoints).
Scenarios are authored in the studio and run on the playground.

## What a scenario contains {#scenarios.what}
Every scenario picks a [game type](doc:game-types), then carries the data that game type
needs plus the presentation shared by all of them: title and description (per language),
media (images, video, sound), typography, and the text strings shown in-game. The
playground takes a scenario and an audience and plays the matching runtime.

## Sync and versioning {#scenarios.versioning}
The studio is the source of truth. Each scenario carries an integer version that bumps
when you save a change, and the playground pulls the latest version on its sync cycle —
no on-site action required. A scenario in flight on the playground keeps using the
version it started with; the next launch picks up the new one.

## Importing scenarios {#scenarios.import}
Scenarios can be created from scratch in the editor or imported from a ZIP of an
existing scenario. The importer also brings older game-type formats (e.g. `maximus`
becomes `tracks`) forward into the current schema.

---
id: launching-a-game
title: Launching a game
app: playground
audience: operator
group: Running games
order: 50
summary: The launch flow — picking a scenario, options, teams and devices.
---

# Launching a game

From the scenarios list, pick a game and open the launch flow. The options you set are
captured into the launched game and drive the on-site runtime.

## Reuse cards {#launch.reuse-cards}
Reuse cards lets the same physical card be assigned to a new team after a cooldown, so a
limited set of cards can rotate across sessions. Set a minimum cooldown to avoid an
accidental immediate re-scan counting twice.

## Auto-register team {#launch.auto-register}
When enabled, a new team is created automatically the first time an unknown card is
punched, instead of you adding it by hand — useful for walk-up play.

## Duration {#launch.duration}
The session length, defaulting to 90 minutes. When it elapses the game ends and final
scores are frozen.

## Language {#launch.language}
Picks which language the on-site display shows for this session. The list comes from
the scenario; the default reflects the scenario's primary language and is overridden
only for this launch.

## Auto-reset page {#launch.auto-reset}
When on, the runtime display returns to the ready screen automatically after results
are shown — operators don't need to press a reset key between teams. Off keeps the
results on screen until manually dismissed.

## Score type {#launch.score-type}
*Tracks only.* Picks how a team's final score is computed: typically either a percentage
of correctly-found checkpoints, or a points total with a per-minute time malus. The
exact options available come from the scenario's tracks configuration.

## Quick Launch {#launch.quick-launch}
Saved launch presets let you start a configured game in one tap. With a single preset
the button launches immediately; with several it opens a picker.

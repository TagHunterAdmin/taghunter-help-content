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

## Players auto register {#launch.auto-register}
When **Auto register team** is on, teams form on the fly: the first time an unknown
card is punched a new team is created and started, instead of you building a roster by
hand — ideal for walk-up play. With it on you choose **how each team is named** via the
two options below. Leave both off and a team simply takes the card's name silently.

![Auto register decision tree](assets/auto-register-tree.svg)

The two naming options are **mutually exclusive** — turning one on turns the other off.

### Self-register team names {#launch.self-register}
Each team types its own name on a full-screen prompt at its first bip. The game waits for
the name before it starts. (An operator can dismiss the prompt with the hidden 4-tap
top-right gesture.)

### Use name pools {#launch.name-pools}
The team is given a random, fun name drawn from the scenario's audience pool — no typing.
The audience comes from the scenario itself; there's nothing to pick.

### Add random name option {#launch.random-name}
A sub-option of self-register: adds a **"Choose my team name for me"** button under the
name field. Tapping it fills in a random pooled name in the team's language; tapping again
re-rolls. Hidden automatically if no pooled names are available for the scenario.

### Allow player to choose their language {#launch.player-language}
A sub-option of self-register, offered only when the scenario ships **2+ languages**. The
registration screen shows flag radios; the launch language is pre-selected. The pick
re-translates the prompt live and is saved on the team — driving that team's in-game text,
its first-bip videos, and the language of the random-name draw.

## Per-team language {#team.language}
Every team has a display language. It defaults to the launch language and can be set three
ways: a player's flag pick (above), the **language dropdown** on a team's details panel, or
the dropdown when you add a team by hand. Team-specific screens (a team's result, enigma
reveal, messages and score) render in that team's language; shared idle screens stay in the
launch language.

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

---
id: statistics
title: Statistics
app: studio
audience: client
group: Reports
order: 80
summary: How game-summary statistics roll up from on-site play to the studio.
---

# Statistics

The Statistics view aggregates **game-summary** records pushed back from on-site play.
Every completed game on the playground emits one summary, and the studio combines them
over time and across clients.

## What's recorded {#statistics.what}
Each summary captures the scenario, the launched game id, start and end timestamps,
team names, and final scores. Individual punches are not included — those stay on the
playground for diagnostics.

## Which games qualify {#statistics.qualifying}
A game contributes to statistics only if it started, ended, and had at least one
non-zero score. Test runs are excluded automatically, so accidental on-site tests
don't skew the totals.

## Per-client vs admin scope {#statistics.scope}
Clients see only their own aggregates. Admins see every client's statistics and can
slice the data by client, scenario, or game type.

## Local archive on the playground {#statistics.archive}
The playground keeps its own local archive of game summaries (in addition to pushing
them to studio), so an offline device can still show its own recent play history. The
studio remains the source of truth for cross-device totals.

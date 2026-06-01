---
id: devices
title: Devices
app: common
audience: all
group: Concepts
order: 40
summary: Pairing hardware, managing it across sessions, and in-game device commands.
---

# Devices

A **device** here is any hardware paired with a client account — typically a playground
running on a Windows machine, or a satellite paired with a mother for multi-station
games. Devices appear in three places:

- **Studio → Devices** (admin) — every paired device across all clients.
- **My Devices** (client) — devices paired with your account.
- **Playground → in-game Devices modal** — the subset of paired devices participating
  in (or available to join) the running game.

## Pairing {#devices.pairing}
Satellites pair with a mother (this app) over the local network. Once paired they
appear in **My Devices** and can receive launch and control commands. Pairing is
remembered locally, so a paired device reconnects automatically next time both come
online on the same network.

## Managing paired devices {#devices.manage}
The Devices list shows each device's name, pairing status, and last-seen time. From
there you can rename a device, deregister it (so it forgets the pairing and stops
receiving commands), or inspect its details. Deregistering is the right move when
retiring hardware or moving it to a different client.

## In-game devices {#devices.in-game}
*Playground only.* During a running game, the Game Devices modal groups your hardware
into three buckets — each with its own actions.

## In this game {#devices.bucket-in-game}
Devices that have joined the running launched game. Their punches feed scoring; you can
tick them and run the **Play** / **Stop** video commands above to push synchronized
playback to them.

## Paired, available to launch {#devices.bucket-available}
Devices paired with this client and online, but not yet in the current launched game.
The per-row **Launch here** button queues a `join_game` command picked up on the next
ping cycle (~10s).

## Paired, offline {#devices.bucket-offline}
Devices paired with this client that haven't checked in recently. Read-only — they'll
move back into "available" automatically when they ping again. The relative timestamp
shows how long since the last check-in.

## Launching to devices {#devices.launch}
You can launch a game to one or several paired devices at once; each runs the same
launched game and reports punches back to the mother.

## Projector window {#devices.projector}
Open a separate projector window to show the audience a live leaderboard while operators
keep the control view on the main screen.

## Play video {#devices.play}
Play a video on the devices selected above at the same time — useful for synchronized
cues. The Play menu picks which video; pre-selecting devices first is required.

## Stop video {#devices.stop}
Stop video playback on the selected devices. Has no effect on devices that aren't
currently playing — safe to press at any time.

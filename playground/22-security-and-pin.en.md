---
id: security-and-pin
title: Security & device PIN
app: playground
audience: operator
group: This device
order: 70
summary: The device PIN, the security gates that use it, and offline PIN recovery.
---

# Security & device PIN

The playground can be set up so a few sensitive actions require a short PIN before they
proceed. This protects an unattended on-site machine from operator errors and from
visitors poking around.

## Device PIN {#security.pin}
A 4-digit PIN stored hashed on this device. It is used by the security gates and by the
nav-bar **Lock** button. Setting a PIN does NOT by itself enable any gate — the gates
below opt in to it. Without a PIN set, every gate is bypassed automatically.

## Security gates {#security.gates}
Per-action toggles that decide which screens require the PIN to exit: ending an
in-progress game, dismissing the logo screen, and leaving fullscreen mode. Each toggle
applies only when a PIN is set; with no PIN the action proceeds normally.

## Recovery codes {#security.recovery}
A small pool of one-time 8-digit codes issued by the studio admin per client. Using a
code clears the PIN on this device so the operator can set a new one — useful when the
PIN is forgotten and the device is offline. Each code is single-use and reported back to
studio once the device next syncs.

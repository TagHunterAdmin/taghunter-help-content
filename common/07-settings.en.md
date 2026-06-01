---
id: settings
title: Settings
app: common
audience: all
group: Reference
order: 90
summary: Where each app's settings live and what each tab covers.
---

# Settings

Each app has its own Settings page, with different concerns. This chapter explains
what lives where.

## Studio settings {#settings.studio}
The admin **Settings** page (Dev → Settings) holds app-wide configuration — API
endpoints, integrations, and operational toggles. End-users don't see it.

The **My Settings** page (`/my/settings`) holds per-client preferences such as default
launch options and UI tweaks.

## Playground settings {#settings.playground}
The playground's **Settings** page is organised by tab:

- **Sync** — content sync cycle status and a manual refresh button.
- **Display** — fullscreen-on-launch, the branded logo screen, and autoLaunch.
- **Security** — the device PIN, security gates, and offline recovery codes. See
  [Security & device PIN](doc:security-and-pin).
- **Updates** — the running app version, the hard-floor / latest version from studio,
  and a manual update check.
- **Network** — LAN-mode mother server, paired mothers, and Windows hotspot.

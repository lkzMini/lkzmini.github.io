---
name: Home server
description: A Raspberry Pi 4 running Pi-hole, WireGuard and a Discord bot in Docker, with encrypted backups, alerts and pinned versions. How it works, decisions and limits.
tagline: A Raspberry Pi 4 at home, with backups and alerts.
order: 3
color: yellow
lineTitle: 'Home server: from a failure to an alert on my phone'
stations:
  - { name: Services in Docker, detail: 'Pi-hole, WireGuard, Discord bot' }
  - { name: Check, detail: Every 5 minutes }
  - { name: Alert, detail: A message in Discord }
  - { name: Backup, detail: 'Encrypted with restic, restore tested' }
decisions:
  - title: WireGuard without PiVPN
    why: PiVPN gave me errors and was complex to maintain. WireGuard on its own did what I needed, so I configured it by hand.
  - title: My PC pulls the copy, the Pi does not send it
    why: This way the Pi holds no credentials for my PC. A problem on the Pi does not give it a way to log in there and delete the second copy.
  - title: Two alert paths
    why: The Pi reports failures to Discord, but a machine that is off cannot report that it turned off. So an external service warns me when the Pi stops sending signals.
  - title: Pinned versions instead of automatic updates
    why: In the past some versions gave errors and I had to change them. Updates are done by hand, one service at a time, with a way back to the previous version.
limits:
  - It is a single machine, with no redundancy.
  - A full recovery onto a new SD card is documented but I have not rehearsed it.
  - The VPN is not checked from outside.
---

## What it is

A Raspberry Pi 4 at home running three things in Docker: Pi-hole, a WireGuard VPN and a Discord bot written in Python that posts news and birthdays.

Pi-hole filters DNS for some of my devices, not the whole house. WireGuard gives me and a few friends remote access.

## The problem it solves

The services worked, but there were no automatic backups and no alerts, and the containers used the `latest` version. I wanted to hear about a failure, have a copy to go back to and know which version was running.

## How it works

Every 5 minutes the Pi checks itself and its services. It sends a message to Discord when something fails and another when it recovers. It only watches: it never restarts or changes anything. It also sends a sign of life to an external service.

Every day restic makes an encrypted backup on a different disk from the one that holds the data, and my PC pulls a second copy. The backup keeps 7 daily, 4 weekly and 3 monthly versions, and it is verified every week. I have tested a restore from the PC copy.

Container versions are pinned: they change only when I decide to.

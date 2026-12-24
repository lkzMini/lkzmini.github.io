---
name: Home server
description: A Raspberry Pi 4 that stays on at home with Docker, Pi-hole, WireGuard set up by hand and a Discord bot written in Python.
tagline: A Raspberry Pi 4 that stays on.
order: 3
color: yellow
lineTitle: 'Home server: a Raspberry Pi 4 that stays on'
stations:
  - { name: Docker, detail: Every service in a container }
  - { name: Pi-hole, detail: DNS for the house }
  - { name: WireGuard, detail: Set up by hand }
  - { name: Discord bot, detail: 'Python, news and birthdays' }
---

## What it is

A Raspberry Pi 4 at home that stays on.

## How it works

Everything runs in Docker, including Pi-hole and WireGuard. Pi-hole is the DNS server for the house. WireGuard, a VPN, is configured by hand, without PiVPN or wg-easy, and it also gives access to a few friends. A Discord bot written in Python posts news and birthdays.

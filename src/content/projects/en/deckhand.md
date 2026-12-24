---
name: Deckhand
description: Use an Android phone as a remote control for a Windows PC on the home network, with no cloud or account. How it works, decisions and limits.
tagline: Your phone as a remote control for your PC. No cloud, no account.
order: 2
color: blue
lineTitle: 'Deckhand: from a phone to a PC'
stations:
  - { name: Android phone, detail: Native Kotlin }
  - { name: Home network, detail: 'HTTPS, pinned certificate' }
  - { name: Windows agent, detail: 'C# and .NET' }
  - { name: 'OBS, apps, sensors', detail: Only what you allowed }
card:
  summary: Runs OBS, opens apps, watches temperatures and hardware errors, installs updates. Smooth on a phone with 1 GB of RAM.
  image: ../images/deckhand/deckhand-pc.png
  imageAlt: The Deckhand window on the PC, choosing which OBS items the phone shows
  link: { label: Source and download, url: 'https://github.com/lkzMini/deckhand' }
decisions:
  - title: The phone pins the PC’s certificate
    why: A home network has no public certificate authority to rely on. While pairing, you compare the fingerprint on both screens; from then on the phone accepts only that certificate and sends nothing if it changes. A new IP address on the PC does not break the pairing.
  - title: Devices send ids, never commands
    why: Paths, arguments and links are configured on the PC. The API accepts no launch data from a client, so a paired phone can only use what was already allowed.
  - title: The agent is never elevated
    why: It runs as a normal user. Windows gives CPU and drive temperatures only to administrators, so those come from a small optional service, kept separate, that takes no input and only writes readings.
  - title: OBS is only closed when that is safe
    why: The agent refuses while OBS is streaming or recording, while the replay buffer or virtual camera is on, or when it cannot tell. OBS would otherwise ask a question on a PC with nobody in front of it, and unsaved footage could be lost.
limits:
  - It is designed for a home network. It should not be exposed to the internet.
  - The PC side is Windows only and the phone side Android only, version 7.1 or newer.
  - CPU and drive temperatures need the optional sensor service and the PawnIO driver.
  - App updates that need administrator rights have to be approved on the PC.
  - The update list is read from the text winget prints, so rows it cannot fully understand are left out.
  - The published release has the Android app. The PC agent is built from source.
screenshots:
  - image: ../images/deckhand/deckhand-android-obs.png
    alt: Two phone screens of the OBS tab, one idle and one while live with recording paused and the microphone muted
    caption: OBS tab, idle and live. Renders of the app’s screens.
  - image: ../images/deckhand/deckhand-android-pc.png
    alt: Three phone screens with PC audio and actions, a pending shutdown that can be cancelled, and the hardware monitor
    caption: PC, Power and Monitor screens. Renders of the app’s screens.
  - image: ../images/deckhand/deckhand-pc.png
    alt: The Deckhand window on the PC, choosing which OBS scenes, audio inputs and actions the phone shows
    caption: On the PC, you choose what the phone shows.
links:
  - { label: Source code on GitHub, url: 'https://github.com/lkzMini/deckhand' }
  - { label: Latest release, url: 'https://github.com/lkzMini/deckhand/releases/latest' }
---

## What it is

A personal remote control for a Windows 11 PC, from an Android phone on your home network. There is no cloud, no account and no web interface.

## The problem it solves

It lets you handle the PC without sitting at it: stream and record with OBS, open and close apps, change the volume, lock or shut down, send a link, update programs and check temperatures and hardware errors.

## How it works

A small tray agent written in C# and .NET runs on the PC, and a native Kotlin app talks to it over HTTPS. To pair them, the PC shows a single-use code that expires after two minutes, and you compare the certificate fingerprint on both screens. Each phone then gets its own token, stored on the PC only as a hash, which you can revoke at any time.

A window on the PC chooses which apps and which OBS scenes, audio inputs and actions the phone shows. The agent talks to OBS locally through its WebSocket server. The phone reads the OBS state only while that tab is on screen, and the PC samples the monitor only when a phone asks.

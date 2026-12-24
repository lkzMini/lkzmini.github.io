---
name: Pixelsaurr
description: A light desktop app for photo, illustration and video editing on Windows and Linux. How it works, the decisions behind it and its known limits.
tagline: Photo, illustration and video editing in one light desktop app.
order: 1
color: orange
lineTitle: 'Pixelsaurr: from a push to an installer'
stations:
  - { name: Push to GitHub, detail: 'C# and Avalonia' }
  - { name: Build and test, detail: 950 automated tests }
  - { name: Install and remove, detail: The package is tried on Linux }
  - { name: Release, detail: Windows and Linux }
card:
  summary: Background removal runs on your own computer. Exports match the preview, because the app draws every frame itself.
  image: ../images/pixelsaurr/pixelsaurr-video.png
  imageAlt: Pixelsaurr editing a video on a timeline
  link: { label: Source and download, url: 'https://github.com/lkzMini/pixelsaurr' }
decisions:
  - title: A native app in .NET and Avalonia, not a web view
    why: One codebase covers Windows and Linux, Avalonia draws with the same Skia engine as the custom canvases, and I already worked in C#. Electron, Tauri and other web interfaces were ruled out.
  - title: The app renders the export, FFmpeg only compresses
    why: The app makes every frame and every sound of a video with the same code as the preview. Doing it with FFmpeg filters would have meant a second version of transitions and audio effects that could drift from what you see. The cost is that composing uses the processor.
  - title: The model that finds the subject runs on your computer
    why: Removing a background by color fails with hair, animals and groups, and a local model gets them without any photo leaving the machine. It takes several seconds and about 1.5 GB of memory while it works; with less than 2 GB free, the app goes by color and says so.
  - title: Installers only remove what they brought
    why: The package carries a list of its own files. Updating and uninstalling touch only those, so a project saved inside the program folder stays where it is.
limits:
  - The Windows files are not signed, so Windows shows a warning the first time.
  - On Linux it is built and tested by machines, and has not been used by a person yet.
  - Windows 10 should work, but nobody has tried it. There are no versions for Mac, phones or ARM computers.
  - While a video project is open on Windows, its files cannot be moved or deleted.
  - Many large layers take a lot of memory, about 1.7 GB for twenty layers of 24 megapixels.
screenshots:
  - image: ../images/pixelsaurr/pixelsaurr-image.png
    alt: Image editor with a rotated text layer selected over a mountain landscape, and the layer list on the right
    caption: Image editor, with goals, layers and folders.
  - image: ../images/pixelsaurr/pixelsaurr-illustration.png
    alt: Illustration editor with a poster made of a rectangle, a circle, a triangle and a title
    caption: Illustration editor.
  - image: ../images/pixelsaurr/pixelsaurr-video.png
    alt: Video editor with a media library, a preview and a timeline with video and audio tracks
    caption: Video editor, with voice-over recording.
links:
  - { label: Source code on GitHub, url: 'https://github.com/lkzMini/pixelsaurr' }
  - { label: Latest release, url: 'https://github.com/lkzMini/pixelsaurr/releases/latest' }
---

## What it is

A desktop program to edit images, draw illustrations and put simple videos together. It is native, works without an internet connection and needs no account. It runs on Windows and Linux, in English and Spanish.

## The problem it solves

It is meant for someone who has never edited a picture or a video. Every button says what it does, a bar at the bottom says what to do next, and the image editor starts by asking what you want to achieve instead of listing tools.

## How it works

The app has three editors: images with layers and folders, vector illustrations, and a video timeline with several video and audio tracks. Work is saved in `.pixelsaurr` project files, and a copy is kept every few moments in case the computer shuts down.

It is written in C# with Avalonia and SkiaSharp. Magick.NET opens and exports images, FFmpeg decodes and compresses video, OpenAL Soft handles audio, and ONNX Runtime runs the BiRefNet lite model for background removal.

GitHub Actions builds and tests every change on Windows and Ubuntu. A version tag also makes the Windows installer and zip and the Linux package, installs, updates and removes them on a clean machine, and leaves a draft release. A person decides when to publish it.

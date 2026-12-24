# lkzmini.github.io

Portfolio of lkzMini: a static site built with [Astro](https://astro.build), in English (`/`) and
Spanish (`/es/`). No UI framework, no analytics and no client-side JavaScript.

## Run it

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev       # development server
npm run build     # static site in dist/
npm run preview   # serve dist/
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.

## Add a project

1. Put its images in `src/content/projects/images/<slug>/`.
2. Add `src/content/projects/en/<slug>.md` and `src/content/projects/es/<slug>.md`.

The home page, both project pages and the sitemap pick it up. The build fails if a translation is
missing or the front matter does not match the schema in [src/content.config.ts](src/content.config.ts).

```yaml
---
name: My project
description: Meta description, 50 to 200 characters long.
tagline: One sentence under the name.
order: 4                      # position on the home page
color: blue                   # orange, blue or yellow
lineTitle: 'My project: from A to B'
stations:                     # 2 to 6 stops of the line
  - { name: A, detail: Short note }
  - { name: B, detail: Short note }
card:                         # optional colored section on the home page
  summary: Two sentences.
  image: ../images/my-project/main.png
  imageAlt: What the image shows
  link: { label: Source, url: 'https://example.com' }
decisions:                    # optional, 3 or 4
  - { title: What was decided, why: The reason. }
limits: []                    # optional
screenshots:                  # optional
  - { image: ../images/my-project/shot.png, alt: What it shows, caption: Caption }
links: []                     # optional, https only
---

## What it is
```

The Markdown body holds the free sections: what it is, the problem it solves and how it works.

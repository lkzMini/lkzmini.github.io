# CLAUDE.md

Portfolio site of lkzMini. Read [AGENTS.md](AGENTS.md) for the dev server and Astro documentation.

## Commands

- `npm run dev`: development server (`astro dev --background` for agents).
- `npm run build`: must finish with no errors and no warnings.
- `npm run preview`: serve the build.

## Structure

- `src/content/projects/{en,es}/<slug>.md`: one file per project and language; images in `images/<slug>/`.
- `src/content.config.ts`: validated schema.
- `src/i18n/index.ts`: interface strings and home page texts for both languages.
- `src/components/`, `src/layouts/`: pages are thin wrappers in `src/pages/`.
- `src/styles/global.css`: color and spacing variables. Component styles are scoped.
- `design/`: approved home page design and reference images. A local folder, ignored by git, so it
  is missing from a fresh clone. When present, follow its colors, sizes and texts.

## Language

Code, commits and documentation in English. Chat with the owner in Spanish. Spanish site copy is
natural, uses voseo, and is professional and gender-neutral.

## Content rules

- Do not invent data, metrics, clients or experience. Verify every technical claim in its source.
- Project sources are read-only. If information is missing, make the page shorter.
- Home server facts are limited to:
  - A Raspberry Pi 4 with Docker running Pi-hole, WireGuard and a Python Discord bot that posts news
    and birthdays.
  - Pi-hole filters DNS for some of the owner's devices, not the whole house.
  - WireGuard gives remote access to the owner and a few friends. It was configured by hand because
    PiVPN gave errors and was complex to maintain.
  - Starting point: no automatic backups, no alerts, containers on `latest`.
  - Backups: a daily encrypted restic copy on a different disk from the data, plus a second copy the
    PC pulls from the Pi. The Pi holds no credentials for the PC. Keeps 7 daily, 4 weekly and 3
    monthly, verified weekly. A restore from the PC copy was tested.
  - Alerts: a check every 5 minutes posts to Discord on failure and on recovery. An external service
    warns when the Pi stops sending signals.
  - Container versions are pinned. Updates are manual, one at a time, with rollback, because some
    versions gave errors in the past.
  - Limits: a single machine with no redundancy; full recovery on a new SD card is documented but not
    rehearsed; the VPN is not checked from outside.
- The home server repository is private and local: no screenshots of it and no links to its code.
- Never publish anything about the home server that helps an attacker: exact versions, pending
  updates, ports, IP addresses, paths, domains, device names, task schedules, or details of remote
  administration, privileges, file sharing, the router or power (supply and voltage). Do not name the
  external alert service.

## Privacy rules

- Use only "Mini" and "lkzMini". No real name, city, country, phone, LinkedIn or employer names.
- No IP addresses, user names, machine names, local paths or ports of the home network.
- The only contacts are the email address in `src/components/Footer.astro` and
  `https://github.com/lkzMini`.
- Check screenshots for all of the above before adding them, and search `dist/` before publishing.

## Technical rules

- Static site, `site: https://lkzmini.github.io`, no `base`.
- No React or other UI frameworks, no Tailwind, no analytics. JavaScript only if unavoidable.
- Archivo is self-hosted; no requests to Google Fonts.
- Images go through `astro:assets` with width, height and alt text.
- Every page has title, description, Open Graph, canonical, hreflang and a sitemap entry.
- Keyboard navigation, visible focus, AA contrast, `prefers-reduced-motion`, no horizontal scroll
  from 360 px.

## Publishing

- A push to `main` publishes the site (`.github/workflows/deploy.yml`). Always ask the owner for
  confirmation before pushing to `main`.
- The repository is public: everything committed, history included, follows the privacy rules.

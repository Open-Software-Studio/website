# opensoftware.studio

The Open Software Studio's single page — a static Astro site served at
[opensoftware.studio](https://opensoftware.studio).

## Works on the page

- **Work 001 — [myne](https://myne.md)**: encrypted markdown notes. Source at
  [myne-md/myne](https://github.com/myne-md/myne).
- **Work 002 — Open Training Protocol (OTP)**: an open standard for training
  transparency, in progress.

## Run it

Requires Node 22 or newer and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev        # http://127.0.0.1:4321
pnpm build      # static output in dist/
pnpm preview    # serve the built output on 4321
```

The port is set in `astro.config.mjs` (`server.port: 4321`, `output: "static"`).

## Container

`Dockerfile` builds the site and serves `dist/` with `static-web-server`.
`docker-compose.yml` publishes it on port 8080:

```bash
docker compose up --build
```

## What is here

```
src/
├── data/
│   ├── copy.ts              all page copy, English and Turkish
│   └── social.ts            Connect channels and PGP availability
├── designs/01.astro         the page
├── layouts/
│   ├── Base.astro           document shell, fonts, grain
│   └── Legal.astro          shared shell for the legal pages
├── pages/
│   ├── index.astro          / and /en
│   ├── [lang]/index.astro   one route per entry in LANGS
│   ├── impressum.astro      German Imprint (legally authoritative)
│   ├── datenschutz.astro    German Privacy Policy
│   ├── en/impressum.astro   English Imprint
│   └── en/datenschutz.astro English Privacy Policy
├── scripts/
│   ├── kinetic.ts           shared motion engine: reveals, cursor, marquee, clock
│   ├── herofield.ts         hero canvas — ciphertext that surfaces single words
│   ├── vaultfield.ts        Work 001 (myne) canvas
│   └── protocolreport.ts    Work 002 (OTP) transparency-report visual
└── styles/
    ├── fonts.css            self-hosted variable fonts
    └── kinetic.css          tokens and motion primitives
```

## Notes

- **No external requests at runtime.** Fonts are self-hosted via
  `@fontsource-variable/*`; there are no analytics, no third-party scripts and no
  cookies.
- **The page is English.** `src/data/copy.ts` carries Turkish strings too, but
  `LANGS = ["en"]`, so only `/` and `/en` are built. The legal pages exist in
  German and English.
- **`prefers-reduced-motion` is respected** — animation is disabled and every
  revealed element is shown.
- The hero, Work 001 canvas and Work 002 report pause themselves when scrolled
  out of view.
- Work 001's case is a ciphertext field that resolves into readable copy; Work 002's
  case is an auto-looping report. Neither has a control in the card chrome.

## Content and licensing

Everything the page says lives in `src/data/copy.ts`; the legal pages have their
own copies under `src/pages/`. See [`LICENSING.md`](LICENSING.md) for the license
split and [`TRADEMARK.md`](TRADEMARK.md) for the studio marks.

## Deploy

CI (`.github/workflows/ci.yml`) builds every pull request and push. On pushes to
`main` it also builds the container image and publishes it to the private
`ghcr.io/open-software-studio/website` package with a `latest` tag and an
immutable `sha-<commit>` tag.

The studio's server pulls `:latest` on a short systemd timer, recreates the
container when the image changes and keeps the previous image for rollback. The
server-side compose and timer are managed outside this repository; the site
repository holds no deploy key or registry credential.


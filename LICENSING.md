# Licensing

This repository is multi-licensed by subtree. The root [`LICENSE`](LICENSE) is
MIT for the code. Prose and copy are CC-BY-4.0, and the visual and brand assets
are all rights reserved. A file that mixes code and prose is governed by the
part being used: the code is MIT, the prose is CC-BY-4.0.

| Subtree / material | Licence | Licence file |
|---|---|---|
| `src/`, `astro.config.mjs`, `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json` — Astro site, scripts, container | **MIT** | [`LICENSE`](LICENSE) |
| `README.md`, page copy under `src/data/copy.ts` and `src/pages/`, legal page texts, `public/pgp/README.md`, and other prose | **CC-BY-4.0** | [`LICENSE-CONTENT`](LICENSE-CONTENT) |
| The opensoftware.studio name, wordmark and studio mark, `public/favicon.svg`, the page layout and visual design, and any imagery | **All rights reserved** | [`LICENSE-ASSETS`](LICENSE-ASSETS) |
| Bundled variable fonts: Archivo, Instrument Sans, Fraunces, JetBrains Mono | **SIL OFL-1.1** | [`public/fonts/OFL.txt`](public/fonts/OFL.txt) |

The opensoftware.studio name and mark are not covered by MIT or CC-BY-4.0.
Their usage policy is in [`TRADEMARK.md`](TRADEMARK.md).

Build-time dependencies (Astro, Lenis, the `@fontsource-variable` packages) are
not redistributed as source. The bundled webfonts are the only third-party
files the site serves. See [`NOTICE`](NOTICE) for the font attribution and the
dependency split.

Copyright (C) 2026 Open Software Studio contributors.

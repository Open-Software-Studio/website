# opensoftware.studio

The studio's single page.

## Run it

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4321
pnpm build      # static output in dist/
pnpm preview    # serve the built output
```

## What is here

```
src/
├── data/copy.ts          all copy, English and Turkish, in one place
├── designs/01.astro      the page
├── layouts/Base.astro    document shell, fonts, grain, language switch
├── pages/
│   ├── index.astro       / and /en
│   └── [lang]/index.astro  /tr
├── scripts/
│   ├── kinetic.ts        shared engine: reveals, cursor, marquee, rails, clock
│   ├── herofield.ts      hero canvas — ciphertext that surfaces single words
│   └── vaultfield.ts     Work 001 canvas — ciphertext resolving into notes,
│                         and periodically into the myne mark
└── styles/
    ├── fonts.css         self-hosted variable fonts
    └── kinetic.css       tokens and motion primitives
```

## Notes

- **No external requests at runtime.** Fonts are self-hosted via `@fontsource`;
  there are no analytics, no third-party scripts and no cookies.
- **Two languages.** `/en` and `/tr`; the switch sits bottom-right.
- **`prefers-reduced-motion` is respected** — animation is disabled and every
  revealed element is shown.
- The hero and Work 001 canvases pause themselves when scrolled out of view.

## Content

Everything the page says lives in `src/data/copy.ts`. Nothing is hardcoded in
the design file, so a copy change is a one-file change in both languages.

# Contributing to opensoftware.studio

Thanks for helping. Open an issue first so the change has a tracked reason.
Work on a branch and open a pull request against `main`; `main` is the branch
that builds and publishes the site image.

Every commit needs a DCO sign-off:

```bash
git commit -s -m "copy: explain the change"
```

Build and check:

```bash
pnpm install --frozen-lockfile
pnpm build
```

Guidelines:

- Keep the site free of external runtime requests: no analytics, no third-party
  scripts, no cookies, no external fonts.
- Copy changes belong in `src/data/copy.ts`; the legal pages have their own
  files under `src/pages/`. Keep German and English legal texts in step.
- Do not overstate what a work does. Work 001 (myne) is source-only; there are
  no prebuilt installers. Work 002 (OTP) is in progress.
- Never commit credentials, tokens or private references.
- By contributing, you agree your code is licensed under MIT and your prose
  under CC-BY-4.0; see [LICENSING.md](LICENSING.md).

# PGP public key

The contact section shows the PGP block only when both of these exist:

1. `public/pgp/opensoftware.asc` — the ASCII-armored public key
2. `pgpFingerprint` in `src/data/social.ts` — the full 40-character fingerprint

## Publish a key

1. Export the public key:

   ```sh
   gpg --armor --export <key-id> > public/pgp/opensoftware.asc
   ```

2. Put the same key's full fingerprint in `src/data/social.ts`:

   ```ts
   export const pgpFingerprint = "....";
   ```

3. Rebuild. The fingerprint and the download link appear together. Without both,
   the Connect section renders the channels only — no placeholder text.

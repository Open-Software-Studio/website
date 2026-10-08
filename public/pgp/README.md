# PGP public key

The contact section on the site links to `opensoftware.asc` in this folder.
Until that file exists, the page shows the fingerprint only and no download link.

## Publish your key

1. Export your public key as ASCII-armored text:

   ```sh
   gpg --armor --export your-key-id > public/pgp/opensoftware.asc
   ```

2. Set the real fingerprint in `src/data/social.ts` (`pgpFingerprint`).

3. Rebuild. The download link now appears automatically.

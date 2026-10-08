// Contact / community channels and PGP key.
// Fill in the real handles below — everything here is rendered as plain links,
// so no third-party embed, no tracking, nothing that would contradict the
// privacy policy.
import { existsSync } from "node:fs";
import { join } from "node:path";

export interface Channel {
  label: string;
  href: string;
  /** small hint shown next to the label */
  note: string;
}

export const channels: Channel[] = [
  { label: "GitHub", href: "https://github.com/Open-Software-Studio", note: "source & issues" },
  { label: "Mastodon", href: "https://[instance]/@[handle]", note: "[@handle]" },
  { label: "Matrix", href: "https://matrix.to/#/#[room]:[server]", note: "[#room]" },
];

export const pgpFingerprint = "[PGP fingerprint]";
export const pgpKeyPath = "/pgp/opensoftware.asc";

// The "download key" link only renders once the exported key actually exists,
// so we never ship a broken link.
export const pgpKeyAvailable = existsSync(join(process.cwd(), "public", "pgp", "opensoftware.asc"));

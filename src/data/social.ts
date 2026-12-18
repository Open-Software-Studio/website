// Contact / community channels and PGP key.
// Everything here is rendered as plain links: no third-party embed, no
// tracking, nothing that would contradict the privacy policy.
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
  { label: "Email", href: "mailto:info@opensoftware.studio", note: "info@opensoftware.studio" },
];

// The PGP block only renders once a real key and fingerprint exist: export the
// public key to public/pgp/opensoftware.asc and set pgpFingerprint to the full
// 40-character fingerprint. Until then the Connect section shows the channels alone.
export const pgpFingerprint = "";
export const pgpKeyPath = "/pgp/opensoftware.asc";

export const pgpKeyAvailable =
  pgpFingerprint !== "" && existsSync(join(process.cwd(), "public", "pgp", "opensoftware.asc"));

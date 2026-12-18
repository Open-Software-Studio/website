import { defineConfig } from "astro/config";

// Static single-pager gallery. No external requests at runtime: fonts are
// self-hosted via @fontsource, and there are no analytics or third parties.
export default defineConfig({
  site: "https://opensoftware.studio",
  output: "static",
  server: { port: 4321 },
  devToolbar: { enabled: false },
});

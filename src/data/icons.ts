// Canonical registry of icon keys for link cards. Each name must match an
// `icon` value in links.json; index.astro throws at build time on unknown
// keys, so a typo fails loudly. Keys also drive the per-card category label
// (categoryByIcon in index.astro). Cards render a right arrow instead of the
// icon itself, so no SVG payloads live here — extend this list when adding a
// new icon name to links.json.
export const iconNames = [
  "coffee",
  "portfolio",
  "blog",
  "contact",
  "github",
  "linkedin",
] as const;

export type IconName = (typeof iconNames)[number];

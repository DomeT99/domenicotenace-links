# Domenico Tenace Links

A simple personal link-in-bio website built with Astro. It showcases profile information and quick access buttons to websites, projects, and contact channels.

## Features

- Clean, minimalist landing page
- Topbar with avatar, name, and site handle
- Hero section with role, heading, and bio
- Featured card for the highlighted link, plus a list of link buttons
- Light/dark theme toggle (persisted, falls back to the system preference) and copy-link button
- SEO metadata, Open Graph/Twitter tags, and JSON-LD structured data

## Project Structure

```text
src/
  components/     # Reusable Astro components
  data/           # Content: profile.json, links.json, icons.ts (valid icon names)
  pages/          # Main page entry
  styles/         # Global styles and design tokens
public/           # Static assets such as images, sitemap, and robots.txt
```

## Development

Install dependencies:

```bash
pnpm install
```

Start the local development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

Run the type check (`astro check`):

```bash
pnpm typecheck
```

## Content Customization

You can update the site content by editing:

- `src/data/profile.json` for profile details and socials (socials feed the JSON-LD `sameAs` property)
- `src/data/links.json` for the link buttons: `icon` values must be names listed in `src/data/icons.ts` (unknown names fail the build), and at most one link can have `highlight: true` (it becomes the featured card shown above the list)

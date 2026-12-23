# Ignacio Arce Castro — Portfolio

Personal portfolio website built with **Vite + React + TypeScript + Tailwind CSS + Framer Motion**, designed for static hosting on **Netlify Free** with zero backend services or environment variables.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Automatic Photography Gallery

The photography section requires zero manual metadata editing:

1. Drop `.jpg` or `.jpeg` files into `public/photos/`.
2. Run `npm run dev` or `npm run build` (both automatically trigger `scripts/generate-gallery.mjs` via `predev` / `prebuild`), or push to GitHub so Netlify rebuilds automatically.

The generator script:
- Reads natural dimensions with `image-size` (pure JS) and EXIF metadata with `exifr` (pure JS).
- Swaps width/height when EXIF Orientation is `5`, `6`, `7`, or `8`.
- Handles stripped or edited JPGs gracefully without throwing.
- Encodes filenames safely for URLs and sorts photos newest-first by `DateTimeOriginal` (falling back to file modification time).
- Outputs `src/generated/photos.json`, which powers the dynamic justified-row photo wall and darkroom lightbox.

## Adding Projects

Append a new typed object to the `projects` array in `src/data/projects.ts`. Action buttons for `repoUrl` and `liveUrl` are only rendered when those properties are provided.

## Netlify Configuration

`netlify.toml` is preconfigured for:
- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback redirect: `/* -> /index.html (200)`
- Immutable caching for `/photos/*` (`Cache-Control: public, max-age=31536000, immutable`)

## Things To Do

- [ ] Add support for displaying pictures and screenshots of each app in the projects section.
- [ ] Explore splitting the site into multiple pages instead of a single scrolling page, so the layout stays clean and easy to browse as more projects are added.

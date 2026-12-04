# Khanh Linh Nguyen — Portfolio

An editorial portfolio presenting Khanh Linh Nguyen's profile, learning work, product and business projects, internships, and personal projects.

## Technology

- Next.js App Router, React 19, and TypeScript 5
- Tailwind CSS 4 and the portfolio styles in `src/styles/globals.css`
- Vercel for deployment; Next.js handles routing, rendering, and image optimization

## Repository structure

The repository has one application root: `portfolio-site/`.

- `src/app/` — App Router layout and routes
- `src/sections/` — portfolio chapters and their content
- `src/components/` — shared UI
- `src/lib/` — shared types, data, and utilities
- `src/styles/` — global styles
- `public/` — chapter and shared media
- `scripts/` — local asset maintenance scripts
- `docs/` — design system, content inventory, and project notes

## Requirements and commands

Use Node.js >=22.13.0. Run commands from `portfolio-site/`:

```sh
npm install
npm run dev
npm run lint
npm test
npm run build
npm run start
```

The development server is available at `http://localhost:5173`. Vercel can deploy the project with its standard Next.js build settings (`npm run build`).

`npm test` runs the route and image-optimization smoke test against the local development server. Start `npm run dev` in another terminal before running it.

## Routes

- `/` — portfolio chapters and navigation
- `/learn/[slug]` — Learn detail pages
- `/projects/[slug]` — project detail pages

See `docs/CONTENT_INVENTORY.md` for the current portfolio content and known missing assets.

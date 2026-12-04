# Repository Guide

## Repository and application roots
- The Git repository root is this directory. The application root is portfolio-site/.
- Keep one Git repository and one application root. Do not nest another portfolio-site inside the app.
- Use standard Next.js App Router commands and Vercel deployment. Do not add Vinext, Vite, Cloudflare Workers, or provider-specific runtimes unless the user requests a hosting change.

## Architecture and ownership
- portfolio-site/src/app/ owns App Router layouts, routes, and route composition. Preserve /, /learn/[slug], /projects/[slug], section IDs, and navigation anchors.
- src/sections/00-hero/ owns the cinematic landing page, scroll scene, and hero content. Do not alter its animation during unrelated work.
- src/sections/01-about/ owns About and toolbox content; 02-learn/ owns Learn, detail pages, and Learn content; 03-innovate/, 04-network/, and 05-horizon/ own their chapters and project content.
- Chapter media belongs in matching public/00-hero/ through public/05-horizon/ directories. Reusable media belongs in public/shared/.
- src/components/ contains genuinely shared UI; src/layouts/, src/hooks/, and src/styles/ are for shared layouts, hooks, and global styles when needed. src/lib/ contains shared utilities, types, and data aggregation.
- Keep docs/superpowers/ planning and source documents; these are existing repository materials.

## Conventions
- Use kebab-case for directories and PascalCase for React component files and exports.
- Keep chapter-specific content, components, and styling inside that chapter. Separate content from presentation where practical.
- Reuse existing typography, CSS variables, spacing, motion, and color conventions documented in docs/DESIGN_SYSTEM.md.
- Preserve content, visual appearance, routes, navigation labels, animations, asset-loading behavior, and accessibility during structural work.
- Do not invent portfolio claims or remove media because it appears unused. Confirm references and ownership first.
- Avoid new dependencies, speculative abstractions, and unrelated changes.
- Treat pre-existing working-tree edits as user work. Never reset, restore, or overwrite them as cleanup.

## Verification
- After each meaningful change batch, run cd portfolio-site && npm run build and npm run lint.
- Run build, lint, and relevant route/asset smoke tests after implementation changes.
- Verify routes and asset URLs affected by file moves. Run git diff --check before reporting completion.

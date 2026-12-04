# Existing Design System

This documents the design currently implemented in portfolio-site/src/styles/globals.css and chapter styles. It records existing conventions; it does not introduce a new visual direction.

## Visual character
The portfolio combines warm ivory surfaces, editorial serif headings, oversized condensed display type, charcoal imagery and panels, vermilion accents, thin dividers, and spacious centered layouts. Hero imagery and the scroll-driven canvas sequence are part of the existing landing-page design.

## Colors
| CSS variable | Value | Current use |
| --- | --- | --- |
| --primitive-paper | #f5f1e8 | Page background |
| --primitive-surface | #fffefa | Light panels |
| --primitive-ink | #191919 | Main text and dark surfaces |
| --primitive-ink-soft | #45423e | Supporting ink |
| --primitive-muted | #68645d | Secondary text |
| --primitive-line | #d8d1c6 | Rules and borders |
| --primitive-vermilion | #c83b2b | Primary accent and focus |
| --primitive-vermilion-bright | #f04b35 | Decorative highlights |
| --primitive-gold | #e9b949 | Small project accents |

Tailwind/shadcn compatibility aliases live in the same stylesheet. Reuse these values rather than creating a competing palette.

## Typography
- Body: Arial/Helvetica, generally 1rem with 1.6 line height.
- Editorial headings: Georgia/Times New Roman.
- Hero display and section numerals: Impact/Arial Narrow fallbacks.
- Script accents: Brush Script MT/Segoe Script fallbacks, decorative only.
- Metadata: SFMono-Regular/Consolas monospace with uppercase tracking.

## Layout and spacing
- .frame is centered and capped at 80rem; side gutters use a fluid clamp.
- Major sections use responsive vertical padding and scroll-margin-top for anchor navigation.
- The hero index and current-product cards use five columns on wide screens and responsive reflow at narrower widths.
- About uses a profile summary beside a compact toolbox; later chapters use editorial project cards and detail routes.
- The spacing unit is 0.25rem. The card radius token is 0.25rem; the fixed header has its own larger radius.

## Motion and interaction
- Motion tokens are 180ms and 240ms.
- Interactions use short color, border, and small transform transitions.
- The hero uses a scroll-driven canvas sequence backed by 192 AVIF frames and a still-image fallback. Treat it as chapter-owned behavior.
- Preserve native anchor navigation, visible focus styling, keyboard operation, and reduced-motion behavior already present in chapter CSS/scripts.

## Responsive behavior
Styles use content-driven breakpoints around 40rem, 42rem, 48rem, 64rem, 68rem, and 72rem. Layouts stack and card grids reduce columns on smaller viewports; retain reading order and avoid horizontal overflow.

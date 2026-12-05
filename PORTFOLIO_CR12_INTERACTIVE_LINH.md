# CR-12 — LINH Interactive Editorial Portfolio

**Status:** Approved design direction; dark cinematic hybrid selected; implementation pending
**Scope:** Hero, navigation, chapter layouts, interaction system and responsive behavior  
**Related:** `docs/PORTFOLIO_CHANGE_REQUESTS.md` (CR-01–11, if present)

## 1. Objective

Create a distinctive, clean and premium portfolio centered on the name **LINH**. Use expressive typography and meaningful interaction at the entrance, then structured, readable content throughout the site.

Design principle: **Expressive entrance, structured experience.**

The reference at https://slavislaveev.com/ is inspiration for responsive interactions only. Do not clone its fan-card composition, visual identity, artwork or layout.

## 2. Hero — Interactive Editorial Index

### Layout

- Full-viewport editorial composition with generous whitespace, balanced spacing and minimal navigation.
- Display the name `LINH` as four oversized, individually interactive letters. Keep the word visually coherent in its default state.
- Include a separate, clearly discoverable `ABOUT` entry.
- Place a shared image preview area, dynamic heading/description and chapter entry link beneath or alongside the typography. Use authentic existing portfolio assets.
- Keep professional identity visible in the default state. Reuse approved name, role and positioning; do not invent a new job title.
- Keep contact, CV and social links compact. Only render verified destinations.
- Use a restrained neutral palette and one accent color, consistent with the existing portfolio. Do not assume the reference site's green palette is required.
- Use responsive typography (`clamp`), consistent grid alignment and restrained shadows. A selected chapter may open a collection of interactive project/content cards; do not reproduce the reference's exact fan composition. No mandatory background video.

### Navigation mapping

| Entry | Chapter | Preview heading | Preview content |
|---|---|---|---|
| ABOUT | Who is Linh? | A little about me. | Portrait, professional identity and competencies |
| L | Learn | Education & Creative Foundations | RMIT, academic projects and creative work |
| I | Innovate | From Ideas to Products | AI products, prototypes and innovation challenges |
| N | Network | People & Professional Experiences | Internships, collaboration and project delivery |
| H | Horizon | Beyond the Present | Personal interests, growth and future direction |

Preview headings are proposed copy, not new factual claims. Preserve existing approved chapter names and resolve routes from the current codebase.

### Interaction states

| Trigger | Expected behavior |
|---|---|
| Initial load | Show LINH, identity, chapter labels and a default preview; use a short entrance animation |
| Pointer enters letter | Highlight the active letter; subtly shift/de-emphasize siblings; reveal full chapter name, heading, description and matching image |
| Pointer moves | Soft cursor-following spotlight; optional subtle image parallax within the preview |
| Pointer leaves | Smoothly restore the default state after a brief transition; avoid flickering when crossing letters |
| Keyboard focus | Provide the same meaningful preview as hover and a visible focus indicator |
| Click / Enter on ABOUT/L/I/N/H | Open a chapter-specific collection of real project/content cards within the LINH index; each card links to its detail page, with an explicit Explore all chapter link |
| Touch | Tap a chapter entry to open its card collection without requiring hover; cards and the direct chapter link remain individually tappable |
| Reduced motion | Disable parallax, cursor tracking and large transitions; keep navigation and content changes functional |

Use a single active-chapter state so typography, imagery and descriptions never disagree. Keep hit areas stable even when letters visually move. Avoid intrusive cursor replacements or animations that block navigation.

**Owner refinement, 5 December 2026:** Linh selected the dark cinematic hybrid. Keep the current 192-frame cover as the first scroll scene and place the interactive LINH index immediately after it. A letter click opens a chapter collection instead of navigating immediately. Provide Back to LINH and Escape behavior with focus return. Header/direct chapter links still navigate in one step. The H01 visual proposal and precise review boundaries are in [`CHANGE-REQUEST.md`](CHANGE-REQUEST.md). This refinement supersedes the earlier click/touch wording in this brief.

Suggested motion values (tune after visual testing): 200–350 ms text/preview transitions, gentle spring transforms, small positional shifts, low-opacity radial spotlight. Do not animate every element simultaneously.

## 3. Information Architecture

Three levels of progressive disclosure:

1. **Hero:** discover and enter ABOUT / L / I / N / H.
2. **Chapter overview:** introduction, highlights, browsable projects and experience.
3. **Detailed case study:** problem, individual role, process, outcomes, evidence and archived gallery.

Do not require users to complete an animation to reach a chapter. Retain a consistent direct navigation mechanism across all pages. Deep links, browser back/forward and direct page loads must work.

## 4. Chapter-specific layouts

| Chapter | Layout | Content to retain / accommodate |
|---|---|---|
| ABOUT | Editorial split profile | Portrait, professional identity, current role, competencies, toolbox, languages and location |
| L — Learn | Education timeline + masonry gallery | RMIT, DCC Dragon Capital, DMSP Eucerin Skin Diary, Illustrator, Photoshop, Figma and Premiere work |
| I — Innovate | Featured work + browsable project grid | Lumos Edu, KopyMatch, PathPlanner AI, AhaFood.ai, MET EV, Zest Aroma, EcoRope and approved public AI projects |
| N — Network | Reverse-chronological experience timeline + expandable details | VinSmart Future, The Merry Luxury, LY Gia Vien, subject to approved content |
| H — Horizon | Editorial photo journal | RMIT Billiards Club, personal interests, professional growth and future direction |

### Content rules

- Preserve all existing content and assets unless explicitly approved for removal.
- Keep Eucerin Skin Diary under Learn; cross-link from product highlights where appropriate rather than duplicating the full case study.
- For Innovate, separate AI & Digital Products from Business & Innovation Challenges. Add filters only if the actual project volume warrants them; provide an All view.
- Prioritize featured projects without hiding remaining projects. Provide clear links to detail pages.
- Use expandable details for longer experience entries; important role and summary information remain visible.
- Keep missing media and unverified claims in a separate implementation report, not as fabricated public portfolio content.
- Company projects, screenshots and internal deliverables require explicit clearance before publication.

## 5. Case Study & Product Archive

Coordinate with CR-02, CR-06 and CR-11 from the prior change-request document.

Each relevant project should support a title, summary, role, timeline/status (where confirmed), problem, personal contribution, approach, outcome and authentic supporting media. Do not invent metrics.

For Lumos Edu, KopyMatch, PathPlanner AI and other products at risk of losing hosting:

- Prioritize capturing actual working screens before the original site is taken offline.
- Use locally stored screenshots of landing pages, core workflows and key outputs; include captions and optional demo video.
- Use swipe/drag gallery, keyboard-accessible controls, image count and lightbox for detailed inspection.
- Use an optional verified live link; when unavailable, label the product as archived and keep the local gallery fully usable.
- Do not make live external hosting a prerequisite for viewing the portfolio case study.
- Review images for private data, credentials and confidential content before publication.

## 6. Interaction System

| Interaction | Where | Implementation approach |
|---|---|---|
| Typography reveal / emphasis | Hero | CSS transforms, opacity, Motion spring; optional SVG/CSS mask |
| Dynamic preview | Hero | React state + Motion AnimatePresence |
| Cursor spotlight | Hero | CSS radial gradient driven by pointer position; non-interactive overlay |
| Magnetic hover | Selected CTA/navigation | Small transform offsets; desktop fine-pointer only |
| Shared layout transition | Hero → chapter | Motion layout transitions where supported by current routing; simple fade fallback |
| Image reveal | Project grid | CSS clip-path or opacity/transform |
| Expandable details | Network | Accessible disclosure / existing Radix primitive if installed |
| Draggable gallery | Case studies | Existing carousel or lightweight Motion/CSS scroll snap |
| Lightbox | Creative works and product archive | Existing accessible dialog component |
| Sticky navigation | Longer chapter/detail pages | CSS sticky with appropriate offsets |

## 7. Technical Constraints

- Retain Next.js, React, TypeScript, Tailwind CSS and existing Framer Motion/Motion integration. Inspect `package.json` before changing dependencies.
- Reuse existing components, routes, content data and assets. Do not migrate frameworks or hosting providers.
- No new Three.js, WebGL, GSAP, Vinext or smooth-scroll libraries by default.
- Keep client components scoped to interactive areas; retain server rendering where appropriate.
- Use optimized responsive images, explicit dimensions, sensible preloading for the initial hero image and lazy loading for non-critical media.
- Use transforms/opacity for motion where possible; avoid expensive full-screen effects or repeated layout recalculation on pointer movement.
- Do not require all 192 existing AVIF frames to load for the new hero. Preserve the original assets until their usage and removal are approved.
- Maintain keyboard navigation, semantic headings, focus visibility, accessible names, readable contrast and `prefers-reduced-motion` support.
- Test desktop, tablet, mobile and touch behavior; no horizontal overflow or hover-only access to content.

## 8. Implementation Sequence

1. Inspect existing source, `AGENTS.md`, content inventory, routes, components and dependency scripts. Record baseline behavior and missing assets.
2. Implement the LINH Hero with reusable chapter metadata and one active state. Validate interaction and responsiveness before changing deeper pages.
3. Connect all five chapter destinations and preserve direct navigation.
4. Adapt chapter overview layouts to the actual content volume. Reuse existing project detail content.
5. Implement the archive gallery and lightbox, coordinating with the prior CRs. Capture at-risk live sites as early as possible if URLs and permissions are available.
6. Validate accessibility, performance, links, content parity and existing build/lint/type-check scripts. Report results and blockers.

## 9. Acceptance Criteria

| ID | Acceptance criterion |
|---|---|
| AC-01 | Hero presents ABOUT and four clearly labeled LINH entries; all five destinations are reachable without animation or hover |
| AC-02 | Hover/focus updates the active letter, preview heading, description and authentic image consistently |
| AC-03 | Cursor spotlight and motion are subtle, do not block clicks, and are disabled for reduced-motion users and inappropriate pointer types |
| AC-04 | Chapter navigation, direct URLs and browser back/forward function correctly |
| AC-05 | Desktop, tablet and mobile layouts remain legible and have no unintended horizontal overflow |
| AC-06 | All existing content remains reachable; no factual claims or media are fabricated |
| AC-07 | Chapter layouts support content growth without adding more items to the Hero |
| AC-08 | Archived project galleries remain usable without the original website being online |
| AC-09 | Existing build, lint and type-check commands pass where configured; any pre-existing failures are documented separately |
| AC-10 | No unapproved dependencies, framework migration, destructive asset removal or confidential publication |
| AC-11 | Capture actual rendered desktop/mobile screenshots and verify interaction states; report any visual or functional limitations |

## 10. Deliverables & Review

- Updated Hero and interaction components.
- Chapter navigation and appropriate overview layouts.
- Reusable project archive gallery/lightbox where needed.
- Desktop/mobile screenshots and validation results.
- Summary of files changed, completed acceptance criteria, missing content/assets and unresolved blockers.

### Approval boundaries

The LINH concept and three-level content structure are approved. Exact font, palette, preview images, motion parameters and route names are implementation decisions to validate against the current design. Do not overwrite other approved CRs or publish confidential material. This brief is not evidence that the source code has already been inspected or changed.

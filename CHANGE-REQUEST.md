# CR-12 Reference Adaptation — Reviewable Change Requests

Prepared 5 December 2026. This document refines the **already approved concept** in [`PORTFOLIO_CR12_INTERACTIVE_LINH.md`](PORTFOLIO_CR12_INTERACTIVE_LINH.md) using findings from [`DESIGN_AUDIT.md`](DESIGN_AUDIT.md). Linh selected **C — Dark cinematic hybrid**: retain the current dark opening, then introduce the reference-inspired interactive **LINH / ABOUT / L / I / N / H** index later in the scroll. This choice approves the direction, while each implementation batch below still requires individual review. No application code was changed for this document.

## Direction to review

Three translations of the reference were considered:

| Direction | Visual and interaction result | Trade-off |
|---|---|---|
| A — Five-card stage | A rail of five overlapping photo cards with hover titles | Closest to the reference's composition; conflicts with CR-12's approved LINH letter index |
| B — LINH editorial stage | Oversized interactive LINH letters, one shared photo preview, large active chapter title, soft patterned background, card lift/tilt and route transitions | Puts the index at the very start |
| **C — Dark cinematic hybrid (selected)** | Current dark hero leads, with LINH interaction in the next scroll chapter | Keeps the cinematic reveal and gives the new index a distinct arrival moment |

**Selected C visual specification:** The existing full-viewport, portrait-led dark opening retains its 192-frame scroll reveal and professional identity. The next viewport-sized segment becomes the **LINH editorial index**: charcoal/near-black background continuing the cinematic tone, warm paper typography, vermilion `#c83b2b`/`#f04b35` active cues and restrained gold `#e9b949`. Use the existing Impact/Georgia/Arial hierarchy: four oversized LINH letters as the main landmark, Georgia for the active chapter heading, Arial for labels and descriptions. Fine original contour/grid linework and generous empty space bring the reference's airy rhythm into the dark palette. One prominent, rounded image preview uses Linh's existing portrait or real project imagery; soft shadow and small perspective movement give it the reference's tactile quality. The index default shows Linh's professional identity and portrait. All five destinations remain visibly named before interaction.

**Scroll handoff:** The existing cinematic scene completes, then normal document scroll reaches the LINH index. A short opacity/translate reveal can mark its arrival. The index does not pin the user or require finishing an animation before navigation. A direct top navigation remains available from the opening onward. On leaving the index, the existing warm-paper chapter surfaces provide a clear tonal transition.

**Desktop index composition:** Compact fixed-or-sticky navigation at top; LINH typographic index occupies the principal left/center region, shared preview panel on the right; active title, one-line explanation and real chapter link sit beside or under the preview. The preview image, title and chapter indicator are all driven by one active key. No five-card fan layout.

**Tablet:** Keep the letters legible in one row if width permits; put the transient preview beneath or beside them based on measured fit. Open collections use a two-column card grid. **Mobile/touch:** Show coherent LINH lettering plus five explicit chapter selectors. One tap opens a vertical collection of readable cards; each card and the separate Explore all link navigates directly. No content or route depends on hover. Avoid a hidden horizontal navigation rail.

**Interaction feel:** Short entrance sequence; letter lift/sibling shift; image crossfade and slight scale; active heading reveal; soft pointer-following spotlight and modest image tilt on fine pointers. Hover/focus only previews the chapter. Clicking/pressing Enter on ABOUT/L/I/N/H **opens a chapter-specific collection of interactive cards in the index**, with a Back to LINH control. Clicking a card opens its existing internal detail route; Explore all opens the chapter overview. Touch tap opens the collection directly. Reduced motion keeps all content and navigation functional without pointer effects.

**Collection content:** ABOUT can show profile/competencies/toolbox panels; Learn shows DCC, Eucerin and selected creative work; Innovate shows Lumos Edu, KopyMatch, PathPlanner AI and AhaFood.ai first, with a path to all remaining projects; Network shows approved experience entries; Horizon shows the Billiards Club and owner-approved future-direction material. These are curated entry cards, not a replacement for the complete chapters. Counts and labels must match the existing chapter numbering (01 ABOUT, 02 Learn, 03 Innovate, 04 Network, 05 Horizon).

**Interaction states:** `idle` → `preview(chapter)` on hover/focus → `open(chapter)` on click/Enter/tap → project/card route or Back to LINH. One chapter key drives the heading, image and card collection. `Escape` and Back close the open collection and return focus to the triggering letter. Direct header navigation remains a one-step route to each chapter.

## Approval and preservation rules

- CR-12's **LINH concept and three-level information architecture are already approved**. Each row below asks for approval of its exact visual/implementation scope. Approval of one row does not approve the others.
- Keep one Next.js App Router app in `portfolio-site/`, all five chapter names and IDs, `/learn/[slug]`, `/projects/[slug]`, current project content, achievements, galleries, and original media.
- Preserve the current 192-frame opening and its animation as the first scene. H02 adds the LINH index after that scene and may adjust only the handoff into the new section; source frames and portrait files remain in the repo.
- Adapt the reference's visual rhythm, tactility and responsive interaction. Do not use its branding, photos, exact card composition or proprietary source code. Do not invent portfolio facts or impact metrics.
- Keep changes local. Existing working-tree edits belong to Linh. No commit, push or deployment unless separately requested.
- For an approved code batch, present actual desktop/tablet/mobile and interaction captures, verify keyboard/touch/reduced-motion behavior, run build/lint, affected route/asset checks and `git diff --check`.

## Technical correction before implementation

CR-12 suggests an existing Framer Motion/Motion integration. The current [`portfolio-site/package.json`](portfolio-site/package.json) does **not** list either package. The reference proves Vue + CSS transitions, not a need for an animation library. H02 should begin with React state and CSS transforms/opacity. If a shared-layout transition truly needs Motion, propose that dependency as a separate amendment with the specific effect and measured benefit before installation. The existing `embla-carousel-react` dependency and gallery code can support archive interactions without a second carousel library.

## Review sequence

| ID | Priority | Reviewable result | Status |
|---|---|---|---|
| H01 | P0 | Direction C selected; review static opening, preview and clicked-card compositions | Direction approved; revised previews ready for review |
| H02 | P0 | Add interactive LINH/ABOUT index and chapter card collections after current cinematic hero | Proposed |
| H03 | P0 | Direct navigation, mobile fit and touch behavior | Proposed |
| H04 | P1 | Who is Linh? editorial chapter | Proposed |
| H05 | P1 | Learn education timeline and evidence gallery | Proposed |
| H06 | P1 | Innovate featured work and browseable project grid | Proposed |
| H07 | P1 | Network experience timeline and disclosures | Proposed |
| H08 | P1 | Horizon photo journal and close | Proposed |
| H09 | P1 | Case-study/detail-page visual system | Proposed |
| H10 | P2 | Cross-page transitions, micro-interactions and performance pass | Proposed |

### H01 — Approve the visual direction

**Decision recorded:** Linh selected direction C and then clarified that clicking a letter must reveal multiple project/content cards. The current [dark opening capture](docs/reference-audit/local/desktop-top.png) remains the first scene. The isolated [interactive HTML proposal](docs/reference-audit/h01-dark-cinematic-hybrid-preview.html) shows the **next** scroll segment; it is not application code. Its ABOUT/L/I/N/H controls open different card collections, while the cards and Explore all labels illustrate future routes without navigating. Review the [desktop default](docs/reference-audit/h01-hybrid-desktop-default.png), [Innovate preview](docs/reference-audit/h01-hybrid-desktop-innovate.png), clicked [Learn](docs/reference-audit/h01-hybrid-desktop-learn-open.png), [Innovate](docs/reference-audit/h01-hybrid-desktop-innovate-open.png), [Network](docs/reference-audit/h01-hybrid-desktop-network-open.png), and [Horizon](docs/reference-audit/h01-hybrid-desktop-horizon-open.png) collections. The clicked Innovate collection is also captured at [tablet](docs/reference-audit/h01-hybrid-tablet-innovate-open.png) and [mobile](docs/reference-audit/h01-hybrid-mobile-innovate-open.png); clicked Learn has a [mobile preview](docs/reference-audit/h01-hybrid-mobile-learn-open.png). Default [tablet](docs/reference-audit/h01-hybrid-tablet-default.png) and [mobile](docs/reference-audit/h01-hybrid-mobile-default.png) compositions are also captured. These use Linh's existing imagery and project evidence. Direction C authorized this design artifact only. **Acceptance:** The existing opening remains first; LINH is the focal point of the next segment; ABOUT and all four letters have visible labels; a click reveals a distinct, navigable set of cards for that chapter; Linh's identity and brand colors remain recognizable. The exact composition awaits Linh's visual review before H02 implementation.

### H02 — Interactive LINH and ABOUT index

**Decision:** Implement the index immediately after the current 192-frame scene, once its static composition is reviewed. Pointer enter/focus selects a chapter preview; pointer leave restores default after a short, flicker-free delay. Click/Enter/tap opens that chapter's card collection in the same index. Back/Escape closes it; clicking a card follows its real detail route and Explore all follows the chapter anchor. One chapter key drives preview image, heading, description and card data together. Add modest lift, sibling de-emphasis, image crossfade/scale, optional pointer spotlight and tilt for fine pointers. Use CSS/React first. Keep the current opening animation and its files intact; the handoff into the index must be smooth.

**Acceptance:** Five routes/anchors reachable from direct navigation without waiting for an animation; opening professional identity visible; each letter opens genuinely different, evidence-backed cards; every card reaches its case study or approved destination; Back/Escape return focus correctly; no mismatched index preview state; 200–350ms index transitions as an initial target, tuned by capture; reduced-motion mode disables tracking/large movement; no layout movement of hit areas; the current hero still plays as before.

### H03 — Navigation, tablet and mobile states

**Evidence:** Playwright measured local `documentElement.scrollWidth=417px` at a 390px viewport. Existing narrow top navigation has an initial clipped view; its CSS is horizontally scrollable, so that is a discoverability issue rather than a proven dead link. [Measured data](docs/reference-audit/playwright-verification.json) · [mobile capture](docs/reference-audit/local/mobile-top.png).

**Decision:** Identify the exact overflow source, make five chapter choices visible/reachable on touch and keyboard, and retain persistent direct navigation across chapter/detail pages. Mobile index selectors open the chapter card collection on tap; direct chapter links remain separately available. **Acceptance:** 390px document width at 390px viewport; all five destinations and contact controls work; cards are readable and reachable on touch; direct loads/back/forward work; tablet layout has no accidental clipped content.

### H04 — Who is Linh? editorial chapter

**Decision:** Use a spacious portrait/text split, clear competency blocks and progressive toolbox presentation; preserve all 21 tools, role details and languages. Include a light image reveal and links to relevant work. **Fact check before copy edit:** About says Hanoi, contact/footer says Ho Chi Minh City; Linh must confirm the current public location. **Acceptance:** all current facts/assets remain accessible and no title/seniority is inflated.

### H05 — Learn chapter

**Decision:** Education timeline followed by an image-led, responsive evidence gallery for RMIT, Dragon Capital, Eucerin and creative coursework. Cards can lift/focus and reveal concise contribution; touch labels remain visible. Keep all six `/learn/[slug]` routes and their media. **Acceptance:** awards and personal contributions are attributed correctly; storyboard/prototype material is labeled accurately; all route/media links work.

### H06 — Innovate chapter

**Decision:** Featured AI/digital product gallery with active preview, followed by browseable Business & Innovation Challenges. Add a scroll-led project journey within Innovate: a visible year/project rail and a large evidence panel that changes as each project reaches the reading position. The rail can show verified 2024 competition work, 2025 AhaFood.ai coursework and 2026 Lumos Edu/KopyMatch work; projects without a sourced date, including PathPlanner AI, remain in a clearly labeled undated group until Linh confirms timing. Keep Lumos Edu, KopyMatch, PathPlanner AI, AhaFood.ai, MET EV, Zest Aroma and EcoRope visible; cross-link Eucerin to its Learn detail. The clicked LINH card collection is an entry point; this scroll journey is deeper in the chapter. A project preview can use a reference-like image lift/selection, but each project opens Linh's own case study route. **Known link decision:** Hero AhaFood currently points to Figma while an internal `/projects/ahafood-ai` page exists; the proposed primary link is the internal story and Figma becomes a secondary link. **Acceptance:** real screenshots stay distinct from prototype/presentation imagery; archived galleries work without live sites; no mobile imagery is added for Lumos/KopyMatch against Linh's direction; year labels reflect sourced project timing rather than screenshot capture dates.

### H07 — Network chapter

**Decision:** Use the reference's journey pattern as a scroll-led experience timeline: a compact milestone rail stays visible on desktop while the active experience panel shows role, direct contribution and authentic evidence. Selecting a milestone or scrolling changes the active panel; the rail never traps scroll. Show The Merry Luxury and LY Gia Vien; include VinSmart Future only with approved public wording. The current repository does not give verified start/end dates for these experiences, so use ordered experience labels in the design preview and add year/month labels only after Linh supplies or approves them. On mobile, stack the milestones and panels in reading order with no sticky side rail. **Acceptance:** role/summary remain visible before expansion, personal contribution is distinct from team outcomes, dates are sourced, keyboard/touch selection works, reduced motion is respected, and no confidential work is exposed.

### H08 — Horizon chapter

**Decision:** Editorial photo journal combining RMIT Billiards Club sketches/event imagery, personal direction and a contact close. The visual pace should ease after the project-heavy chapters. **Acceptance:** existing evidence remains, future claims are owner-approved, and the section reads fully without motion.

### H09 — Case-study/detail-page visual system

**Decision:** Adapt the reference's spacious text/media balance to existing `/learn/[slug]` and `/projects/[slug]` pages. Use title/role/status, challenge, direct contribution, process/decisions, authentic gallery, outcome/learning and next-project navigation where supported. Keep current `ProjectDetail`/`ProjectGallery` functionality and visual evidence; provide one Learn and one Innovate preview for review. **Acceptance:** routes, media, lightbox, video and links still work; planned functionality remains labeled; smaller coursework pages can stay short.

### H10 — Transitions and performance

**Decision:** Add page/section transitions and focused hover/selection states to approved layouts, matching the reference's responsiveness without copying its code. Use CSS transitions/keyframes and React state; scope effects to visible elements. Measure image/hero transfer and input responsiveness before optimization. **Acceptance:** keyboard/focus and touch equivalents, `prefers-reduced-motion`, no blocking loader, no unnecessary new library, no lost source assets; record before/after captures and measurements.

## Decision log

| Date | Item | Recorded decision | Implemented? |
|---|---|---|---|
| Before this audit | CR-12 | LINH concept and three-level structure approved in original brief | No, per brief |
| 2026-12-05 | H01 | Linh selected C — Dark cinematic hybrid; then requested click-to-open chapter card collections; static compositions revised for review | Design direction only |
| 2026-12-05 | H02–H10 | Implementation batches remain proposed for individual review | No |

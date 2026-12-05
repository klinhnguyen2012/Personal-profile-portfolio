# Reference Website Design Audit

Audit date: 5 December 2026 (Asia/Ho Chi Minh City)  
Reference: <https://slavislaveev.com/>  
Local comparison: <http://localhost:5173/>  
Status: Research and recommendations only. No portfolio implementation is authorized by this document.

**Design context:** [`PORTFOLIO_CR12_INTERACTIVE_LINH.md`](PORTFOLIO_CR12_INTERACTIVE_LINH.md) already approves the LINH interactive editorial concept. Linh selected the **dark cinematic hybrid**: current 192-frame opening first, reference-inspired LINH interaction in the next scroll segment. The revised, individually reviewable scope is in [`CHANGE-REQUEST.md`](CHANGE-REQUEST.md).

## Method and evidence standard

The reference and local site were inspected at 1440 × 900, 820 × 1180, and 390 × 844. Chrome DevTools Protocol recorded screenshots and DOM/computed CSS snapshots in [`docs/reference-audit/`](docs/reference-audit/). A separate Playwright pass checked both sites at those widths and the reference EN/BG control; its measured results are in [`playwright-verification.json`](docs/reference-audit/playwright-verification.json). Public HTML, CSS, and JavaScript resources were inspected read-only. Local source and [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md) supply the portfolio inventory. Measurements below describe the observed build on this date, not a permanent specification.

**Evidence labels:** **Verified** = visible in a capture, measured with DOM/computed CSS, or present in public source. **Inferred** = plausible implementation approach without decisive source evidence. **Unverified** = not observed or not accessible. Screenshots are annotated by the captions below; matching JSON files contain the measured state. The reference site's content and assets remain its own.

## 1. Reference website overview

The reference presents an IT specialist through a quiet mint-and-green visual system. On desktop its homepage is a viewport-height stage with five overlapping, slightly rotated image cards: About Me, Beyond Work, Professional Journey, Lab & Projects, and What's Next. Hovering a card lifts it and reveals a large heading plus supporting sentence. A restrained three-part header, language switch, contact button, and footer frame this stage. This is **not** a conventional long scrolling homepage at desktop: Playwright measured `documentElement.scrollHeight = 900px` at a 900px viewport. At 390px, the same five cards form a vertical sequence and the document height is 2235px. Longer desktop routes scroll inside `<main>` (for example Professional Journey: 1296px content in a 748px main viewport). [Desktop](docs/reference-audit/home-desktop.png) · [Mobile](docs/reference-audit/home-mobile-scrolled.png) · [Playwright measurements](docs/reference-audit/playwright-verification.json).

The top navigation exposes Highlights, About me, and Projects. Card links open narrative destinations. The Lab & Projects destination is an in-page selector with a changing preview and outbound project link; the observed site did not expose separately routed case-study pages for each lab item. More Projects is another overview/list route. This distinction matters for adaptation: Linh's existing `/learn/[slug]` and `/projects/[slug]` pages are richer and should remain. [Lab selector](docs/reference-audit/lab-selected.png) · [Projects overview](docs/reference-audit/projects-desktop.png).

### Annotated screenshot index

| Capture | Annotation / observation |
|---|---|
| [Home, desktop](docs/reference-audit/home-desktop.png) | One-screen composition; cards overlap across a rail; header and footer remain visible. |
| [Home, tablet](docs/reference-audit/home-tablet.png) | 820px layout uses a horizontally browsable card row and taller header. |
| [Home, mobile](docs/reference-audit/home-mobile-scrolled.png) | 390px cards stack at approximately 350 × 371px; captions remain visible without hover. The initial full-page capture showed an offscreen Lab image blank until its reveal ran; the scrolled capture shows it loaded. |
| [About and Lab hover](docs/reference-audit/home-hover-about.png) · [Lab hover](docs/reference-audit/home-hover-lab.png) | The active card lifts, enlarges and gains emphasis while a heading and description appear. |
| [Language state](docs/reference-audit/home-language-bg.png) | Clicking BG replaces navigation copy with Bulgarian; this is a button state, not a menu drawer. |
| [About card detail](docs/reference-audit/about-desktop.png) · [mobile](docs/reference-audit/about-mobile.png) | Narrative text and portrait form a two-column desktop layout, then stack. |
| [Personal](docs/reference-audit/personal-desktop.png) · [mobile](docs/reference-audit/personal-mobile.png) | Related personal story uses text/image composition. |
| [Professional Journey](docs/reference-audit/journey-desktop.png) · [scrolled](docs/reference-audit/journey-scroll.png) · [bottom](docs/reference-audit/journey-bottom.png) | Content continues within the central main region while shell remains in place. |
| [More Projects](docs/reference-audit/projects-desktop.png) · [hover](docs/reference-audit/projects-hover.png) · [mobile](docs/reference-audit/projects-mobile.png) | Desktop overview uses three columns; row hover and mobile column collapse are observable. |
| [Lab & Projects](docs/reference-audit/lab-desktop.png) · [selected](docs/reference-audit/lab-selected.png) · [mobile](docs/reference-audit/lab-mobile.png) | Selecting a lab item swaps preview, description, and outbound link inside the same route. |
| [Beyond Work](docs/reference-audit/beyond-desktop.png) · [What's Next](docs/reference-audit/next-desktop.png) | Narrative/detail destinations preserve the same shell and visual language. |
| [Footer](docs/reference-audit/home-desktop.png) · [mobile footer](docs/reference-audit/home-mobile-scrolled.png) | GitHub, CV, LinkedIn and Privacy stay in a light footer; mobile adds contact there. |
| [Local desktop](docs/reference-audit/local/desktop-top.png) · [local mobile](docs/reference-audit/local/mobile-top.png) | Current site uses dark cinematic hero, editorial type and the five-chapter navigation. |

## 2. Extracted design tokens

Values below are **verified** from computed styles or the publicly served stylesheet [`index-B9WmMHhu.css`](https://slavislaveev.com/assets/index-B9WmMHhu.css). The asset hash may change after deployment.

| Token / element | Measured value |
|---|---|
| Background `--bg` | `#f8fbf9` |
| Surface `--surface`, `--surface-2` | `#88c4af`, `#79bda7` |
| Text `--text`, muted `--muted` | `#21342d`, `#5e746b` |
| Accent `--accent`, strong accent | `#69c7ba`, `#317c70` |
| Display and body font | `Onest, sans-serif`; weights 300, 400, 500, 600, 700 requested from Google Fonts |
| Page gutter | `clamp(20px, 5vw, 80px)`; resolves to 72px at 1440px and 20px at 390px |
| Section gap | `clamp(28px, 4vw, 64px)` |
| Fast / UI / page-in / page-out duration | `.18s` / `.24s` / `.42s` / `.28s` custom properties |
| Easing | `cubic-bezier(.16,1,.3,1)` out; `cubic-bezier(.55,.05,.65,.45)` in; `cubic-bezier(.22,1,.36,1)` UI |
| Header and footer | 76px high at 1440 × 900; header padding `16px 72px`; mobile header approximately 110px and footer 128px, padding `16px 20px` |
| Header text / contact button | Onest 14px/500 for header; button 13px/700, `#078b78` computed background, `0 8px 18px rgba(0,0,0,.22)` shadow |
| About heading | 48px/600, line-height 51.84px at desktop |
| Projects heading | 43.2px/700, line-height 41.472px at desktop; 35.1px/700, 33.696px at 390px |
| Home card rail | 1281.6px wide at 1440px, x≈79px; 5 overlapping cards; individual image sources vary in aspect ratio |
| Tablet / mobile card | At 820px first slot 320 × 338.9px; at 390px first slot 350 × 370.7px |
| Hover card shadow | `0 28px 60px rgba(0,0,0,.16), 0 10px 20px rgba(0,0,0,.1)` on active card |

Background linework is drawn with CSS radial and repeating-radial gradients (**verified** in stylesheet), rather than requiring a background bitmap. The cards use rounded corners, photo crops, soft shadows, and slight rotation. Source image intrinsic dimensions vary (for example About Me 1152 × 1220; Beyond Work 1200 × 900), while the card boxes normalize their display sizes. Exact crop focal points for every viewport were not exhaustively measured.

| Home card | Source pixels | Displayed image bounds at 1440px | Displayed bounds at 820px / 390px |
|---|---:|---:|---:|
| About Me | 1152 × 1220 | 337 × 376 | 320 × 339 / 350 × 371 |
| Beyond Work | 1200 × 900 | 316 × 357 | 320 × 339 / 350 × 371 |
| Professional Journey | 479 × 596 | 304 × 347 | 320 × 339 / 350 × 371 |
| Lab & Projects | 1122 × 1402 | 324 × 365 | 320 × 339 / 350 × 371 |
| What's Next | 358 × 819 | 337 × 375 | 320 × 339 / 350 × 371 |

These are DOM bounding rectangles rounded to the nearest pixel, so desktop rotation and perspective affect the displayed bounds; they are not underlying CSS width/height declarations. [Desktop DOM](docs/reference-audit/home-desktop.json) · [Tablet DOM](docs/reference-audit/home-tablet.json) · [Mobile DOM](docs/reference-audit/home-mobile.json).

## 3. Component inventory

| Component | Observed role | Adaptation note |
|---|---|---|
| Header brand + three-link nav | Persistent shell and route context | Keep Linh's five chapter names and existing section anchors. |
| EN/BG switch | Changes interface copy | No evidence that Linh needs a second language; optional only. |
| Contact CTA | Clear action in header, repeated on mobile footer | Reuse only verified contact destinations. |
| Five image cards | High-level route selection with hover focus | Translate their tactile hover, active heading and image-led discovery into CR-12's LINH-letter index and one shared preview. |
| Narrative detail layout | Text + portrait or media | Useful for About and experience stories. |
| Project overview rows | List on one side, focus themes/visual content on others | Adapt for browsing, not as a substitute for Linh's case studies. |
| Lab project selector | In-page project preview and outbound link | Potential pattern for a featured project index. |
| Detail navigation + footer | Continuity between routes | Retain existing `/learn/[slug]` and `/projects/[slug]` navigation. |

## 4. Layout and grid analysis

Desktop shell: the root portfolio container is `100dvh`, flex-column and overflow-hidden (**verified CSS**). At 1440 × 900, header/main/footer measure 76/748/76px. The card rail occupies a horizontal center band and overlaps deliberately. At 820px, the header becomes approximately 120px and the cards form a horizontal browsing row. At 390px, the header/navigation wrap into two rows; the card list becomes a vertical stack with 20px outer gutters. The CSS includes `scroll-snap` for the intermediate horizontal-card layout; it is not evidence of a smooth scrolling library.

Inside routes, `.intro-page` uses `28px clamp(24px,6vw,92px) 44px` padding; About's measured content grid is approximately 730px text + 453px portrait with a gap, within 1240px. `.projects-page` uses `32px clamp(28px,5.5vw,86px) 38px` padding and a three-column desktop arrangement measured near 448/493/224px. At 390px the projects overview collapses to one approximately 350px content column. `.highlight-detail-page` uses `18px clamp(22px,5vw,76px) 38px` padding. Longer desktop pages retain the shell and scroll the main element internally; mobile lets the document grow. [About DOM](docs/reference-audit/about-desktop.json) · [Projects DOM](docs/reference-audit/projects-desktop.json) · [Mobile DOM](docs/reference-audit/projects-mobile.json).

## 5. Motion and interaction inventory

| Effect | Observation and evidence | Implementation interpretation |
|---|---|---|
| Card ambient sway | **Verified CSS:** alternate 3.8s ease-in-out keyframe on desktop cards. | CSS keyframes on transform, disabled under reduced motion. |
| Card hover | **Verified runtime/CSS:** lift and emphasis; CSS target includes `translateY(-10px) scale(1.025)` with `.22s cubic-bezier(.22,1,.36,1)`; active shadow above. | Pointer/focus state + transform/box-shadow transitions. |
| Card heading/description reveal | **Verified screenshots:** text appears with hovered card. | Conditional state and opacity/translate transitions; precise state wiring is inferred. |
| Pointer tilt and glare | **Verified CSS/bundle:** perspective transforms use pointer-driven CSS variables such as `--photo-x`/`--photo-y`; glare opacity transition `.18s`. | Pointer coordinates mapped to CSS custom properties; clamp and disable on touch/reduced motion. |
| Project row hover | **Verified:** row shifts/emphasizes on hover; `padding-left .22s cubic-bezier(.22,1,.36,1)` in CSS. | CSS transition and selected row state. |
| Lab selection | **Verified:** clicking a list item changes the preview, copy and link in place. | Small client-side active-item state; no individual project route observed. |
| Route content entrance/exit | **Verified CSS:** route-specific enter/leave classes and keyframes; examples include project stagger around .50/.55/.62s and exits around .32–.39s. | Vue transition classes and CSS keyframes; exact sequencing during every navigation was not frame-by-frame timed. |
| Mobile image reveal | **Verified runtime:** offscreen Lab card image appeared after scrolling; `IntersectionObserver` exists in bundle. | Viewport-triggered visibility/lazy reveal is strongly supported; exact observer configuration unverified. |
| Loading animation | **Unverified:** no distinct loader was observed. | Do not design around an assumed loader. |
| Scroll pinning, parallax, custom cursor, text mask | **Unverified:** no decisive runtime observation or source proof. | Do not claim these reference effects exist. |

The stylesheet includes `prefers-reduced-motion` handling. Keyboard focus uses a `2px solid var(--accent-strong)` outline with 4px offset on links/buttons. Hover-only cues should have visible focus and mobile equivalents in any adaptation. [Hover screenshots](docs/reference-audit/home-hover-about.png) · [Selected lab](docs/reference-audit/lab-selected.png).

## 6. Verified technical stack and resources

- **Verified:** Public HTML loads a small JavaScript application shell and hashed `/assets/index-*.js` and `/assets/index-*.css`; page content is assembled at runtime. The shipped bundle includes Vue runtime/createApp, Vue Router link/view usage and scoped `data-v-*` CSS selectors. Routes are client-side navigation targets. [HTML](https://slavislaveev.com/) · [CSS](https://slavislaveev.com/assets/index-B9WmMHhu.css) · [JS](https://slavislaveev.com/assets/index-CV9JadVG.js).
- **Verified:** CSS custom properties, keyframes, responsive media queries, `IntersectionObserver`, and `requestAnimationFrame` occur in public resources. Images are served as `.webp`; the HTML preconnects to Google Fonts. Cloudflare Insights is loaded. The public files do not establish a server rendering strategy beyond the observed client shell.
- **Inferred:** Hashed `index-*` asset naming is consistent with a Vite-style build, but the build tool is not proven from public filenames alone. A responsive `<img>`/CSS crop strategy appears to manage images; exact build-time image optimization is unverified.
- **Unverified:** GSAP, Lenis, Three.js, a WebGL canvas, a custom cursor library, and an app-specific use of the browser View Transitions API. A framework library containing a capability string is not proof that the site uses that capability. No such library should be added to Linh's Next.js app on this evidence.
- **Performance considerations:** The desktop root avoids a tall homepage, but five large images still dominate the first view. Mobile stack uses viewport reveal. The reduced-motion styles are a useful accessibility precedent. No laboratory performance score, transfer-size budget, or Core Web Vitals data was measured here, so performance claims remain unverified.

## 7. Responsive design analysis

The public stylesheet has media rules at approximately 1380, 1200, 1180, 1160, 1100, 1050, 1000, 900, 800, 700, 480 and 420px (**verified source**). The meaningful observed changes are: project grid reflows by 1180px, header adapts around 900px, card layout changes around 800/700px, and typography/padding tighten further at 480/420px. These are reference-specific breakpoints, not required values for Linh's design. At 820px, screenshot and computed data show the card row; at 390px, screenshots show vertical cards, a two-row header, and footer contact CTA. Touch users get persistent card labels rather than relying on hover. [Tablet](docs/reference-audit/home-tablet.png) · [Mobile](docs/reference-audit/home-mobile-scrolled.png).

## 8. Comparison with Linh's current portfolio

| Area | Current portfolio | Reference | Design implication |
|---|---|---|---|
| Identity | Warm paper `#f5f1e8`, ink `#191919`, vermilion `#c83b2b`, gold `#e9b949`; editorial Georgia and bold Impact; cinematic portrait/192-frame AVIF hero. | Pale mint, dark green, Onest, soft linework and image cards. | Keep the dark portrait opening; follow it with a spacious dark LINH index using original linework, warm-paper type, a real photo preview and vermilion cues. |
| Structure | One long homepage with `#about`, `#learn`, `#innovate`, `#network`, `#horizon`, `#contact`; internal Learn and project routes. | Viewport stage, a small route set and internally scrollable detail mains. | Preserve five chapters and existing routes/anchors; do not compress all work into cards. |
| Work evidence | Rich project entries, galleries/lightbox, videos, supplied product screenshots and case-study copy. | Project overview and lab selector; individual lab routes not observed. | Surface Linh's existing evidence sooner, with better preview hierarchy and truthful captions. |
| Motion | Existing cinematic scroll sequence and chapter transitions. | CSS card sway/hover, pointer tilt and route transition. | Keep the opening sequence; add a short handoff to CR-12's active-letter preview, image reveal, spotlight, focus/tap states and later page transitions. |
| Mobile | Long single-column document. Playwright measured 417px document width at 390px viewport. | Vertical cards, 390px document width at 390px viewport. | Audit the local horizontal overflow before style changes; determine exact offender rather than guessing. |

The current site's content map is recorded in [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md). A captured baseline for every local chapter is in [`docs/reference-audit/local/`](docs/reference-audit/local/). Two content consistency questions need owner review before any copy change: About currently says Hanoi while the footer/contact says Ho Chi Minh City; the Hero AhaFood card links to external Figma although `/projects/ahafood-ai` exists. These are observations, not fixes made in this audit.

**Selected direction C, refined after visual review:** The existing dark cinematic hero remains the first viewport and keeps its 192-frame scroll behavior. The next scroll segment becomes a full-height **LINH editorial index** with oversized interactive letters, a transient photo/project preview on hover/focus, a large active heading, subtle original linework and tactile movement. **Click/Enter/tap opens several cards for the chosen chapter within that index**; a card leads to its detail page, Explore all leads to the complete chapter, and Back/Escape returns to LINH. Each chapter has distinct, real content. Direct header navigation remains available through the opening and index. The warm-paper chapter surfaces follow the dark index as a deliberate tonal transition. The reference's five-card fan composition, green palette and images are not reused. The [H01 interactive design prototype](docs/reference-audit/h01-dark-cinematic-hybrid-preview.html) demonstrates different clicked card collections for [Learn](docs/reference-audit/h01-hybrid-desktop-learn-open.png), [Innovate](docs/reference-audit/h01-hybrid-desktop-innovate-open.png), [Network](docs/reference-audit/h01-hybrid-desktop-network-open.png), and [Horizon](docs/reference-audit/h01-hybrid-desktop-horizon-open.png), plus a [mobile Innovate arrangement](docs/reference-audit/h01-hybrid-mobile-innovate-open.png). These are proposals, not the current site; card destinations are reserved for H02 implementation.

### Complete local content inventory for redesign preservation

- **Hero:** Khanh Linh Nguyen, AI Project Management · Product Development positioning, five featured products (Lumos Edu, KopyMatch, PathPlanner AI, Eucerin Skin Diary, AhaFood.ai), portrait and 192 AVIF frames.
- **Who is Linh?:** biography, current AI PMO internship, four competency groups and 21-tool toolbox.
- **Learn:** RMIT, DCC · Dragon Capital, Eucerin Skin Diary, Illustrator, Photoshop, Figma and Premiere Pro; 6 `/learn/[slug]` routes, awards, coursework, storyboard/prototype media and video links.
- **Innovate:** Lumos Edu, KopyMatch, PathPlanner AI, AhaFood.ai, MET EV, Zest Aroma and EcoRope; project detail routes, evidence galleries, live/prototype links, roles and recognition where supported.
- **Network:** The Merry Luxury and LY Gia Vien experience and associated content/event evidence.
- **Horizon:** RMIT Billiards Club experience, concept/sketch/event media and future direction copy.
- **Shared:** Header navigation, contact/footer, `PortfolioSection`, `ProjectDetail`, `ProjectGallery`, lightbox/media presentation, section IDs, internal routing and accessibility behavior. Original media remains under `public/00-hero/` through `public/05-horizon/` and `public/shared/`.

## 9. Chapter-by-chapter redesign recommendations

These are proposals only. Each change is split into a separate approval item in [`CHANGE-REQUEST.md`](CHANGE-REQUEST.md).

| Chapter | Composition and grid | Type and imagery | Interaction, scroll and detail pages |
|---|---|---|---|
| **Who is Linh?** | Editorial portrait/text split; role, competencies and toolbox in progressively denser blocks. | Preserve Georgia display, warm paper and personal portrait; use vermilion metadata. | Portrait reveal, clear links and normal page scroll. About should lead to real evidence, not unsupported metrics. |
| **Learn** | Education timeline, then image-led index for DCC, Eucerin and creative coursework. | Use actual recognition, storyboard, Figma and coursework assets with readable captions. | Card lift/focus and selected preview can expose one-line contribution; retain all `/learn/[slug]` routes and galleries. Mobile labels remain visible. |
| **Innovate** | Featured project cards lead to a scroll-led journey: compact milestone rail beside a changing product/evidence panel, followed by the full archive. | Use existing product screenshots and distinct prototype/public-interface labels; show year only where sourced (2024 competition evidence, 2025 AhaFood.ai, 2026 Lumos/KopyMatch). Undated projects stay unnumbered pending confirmation. | Scroll selects the active panel, while clicking a milestone works independently; no scroll lock. Retain `/projects/[slug]` case studies with role, problem, contribution, decisions, evidence and outcome. |
| **Network** | Experience milestone rail beside a large active role/evidence panel on desktop; stacked sequence on mobile. Current role only after approved copy is available. | Use existing social/calendar/event evidence; no reconstructed company screens. The Merry Luxury and LY Gia Vien have no verified employment dates in the current repo. | Scroll or click selects an experience; role/summary remain visible, and the side rail does not trap scroll. Add dates only when supplied or approved. |
| **Horizon** | Pair personal Billiards Club story with a future-facing photo journal and contact invitation. | Preserve booth sketches/event imagery and current warm visual identity. | Gentle image transitions and reduced-motion-safe finish. Any detailed page should explain concept, execution and evidence honestly. |

Across chapter details, a reusable **structure** is useful: summary → role and scope → challenge → direct contribution → selected evidence → outcome/learning → next project. The layout may vary by project size. Existing case studies and gallery media should be preserved; do not impose a long template on a small course exercise.

## 10. Evidence matrix and adaptation decisions

| Design Element | Reference Implementation | Evidence | Recommended Adaptation | Implementation Complexity |
|---|---|---|---|---|
| Image-led chapter index | Five overlapping rotated cards on a desktop stage | [Home desktop](docs/reference-audit/home-desktop.png), [DOM](docs/reference-audit/home-desktop.json) | Add CR-12 LINH letters + ABOUT after the existing cinematic opening; hover/focus previews, click opens chapter-specific project/content cards | High |
| Persistent labels on touch | Mobile cards show captions without hover | [Home mobile](docs/reference-audit/home-mobile-scrolled.png) | Always show project titles and status on mobile | Low |
| Brand palette | `#f8fbf9`, green variables | [Computed CSS](docs/reference-audit/home-mobile.json) | Retain Linh's paper, ink, vermilion and gold | Low |
| Typography | Onest body/display; measured 48px About H1 | [About DOM](docs/reference-audit/about-desktop.json) | Keep Georgia/Impact/Arial hierarchy; use reference's concise scale discipline | Medium |
| Responsive gutter | `clamp(20px,5vw,80px)`; 72px at 1440 | [Home DOM](docs/reference-audit/home-hover-about.json) | Audit current `.frame` and mobile gutters before changing | Low |
| Detail text/media grid | About approximately 730/453px columns | [About DOM](docs/reference-audit/about-desktop.json) | Use editorial split where it helps Linh's biography and experience | Medium |
| Project preview selector | Lab item changes image/copy/link in place | [Selected lab](docs/reference-audit/lab-selected.png) | Optional featured project index; keep internal project detail routes | Medium |
| Card tilt and reveal | Perspective variables, hover lift, CSS transitions | [Hover](docs/reference-audit/home-hover-lab.png), [CSS](https://slavislaveev.com/assets/index-B9WmMHhu.css) | Active LINH letter, shared preview tilt/crossfade, spotlight and selected project states; touch/focus/reduced-motion equivalents | High |
| Mobile document fit | Reference 390px document width at 390px viewport | [Playwright](docs/reference-audit/playwright-verification.json) | Investigate local 417px document width at 390px viewport as a separate approved fix | Low–Medium |
| Route architecture | Vue client routes; no individual lab case-study routes observed | [Public JS](https://slavislaveev.com/assets/index-CV9JadVG.js), [Lab](docs/reference-audit/lab-desktop.png) | Preserve Next.js App Router, `/learn/[slug]`, `/projects/[slug]` | None |
| Background texture | CSS radial/repeating-radial linework | [Public CSS](https://slavislaveev.com/assets/index-B9WmMHhu.css) | If desired, develop an original paper/line texture using Linh's visual language | Low |

## 11. Proposed implementation priorities

1. **P0 — CR-12 handoff and index:** keep the cinematic opening, review the dark index composition and clicked card collection, then build ABOUT/L/I/N/H preview and open-card states in the next scroll segment.
2. **P0 — Navigation and responsive fit:** resolve the measured 390px overflow, ensure named touch selectors and direct chapter links, and retain all routes/anchors.
3. **P1 — Image-led chapters and case studies:** adapt each chapter's composition and preview interaction while retaining evidence, route depth and accurate contribution copy.
4. **P2 — Motion and accessibility:** add page/preview transitions, keyboard/focus and reduced-motion behavior; validate pointer effects on fine pointers only.
5. **P2 — Performance validation:** measure image transfer, hero behavior and route navigation before optimization. The current app package has no Motion dependency, so any addition requires an explicit, evidence-based amendment.

Approval is per item in [`CHANGE-REQUEST.md`](CHANGE-REQUEST.md). No redesign or implementation code was written as part of this audit.

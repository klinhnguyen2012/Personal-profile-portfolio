# Portfolio — Content & Product Archive Change Requests

Status: Proposed for review and implementation  
Baseline: Portfolio Content Inventory supplied by the owner  
Scope: Content, information architecture, case studies, media preservation and related UI improvements.

## 1. Implementation rules

- Keep the existing five chapters and visual identity. Do not redesign the entire website.
- Retain the current Next.js stack if confirmed in `package.json`. No Vinext migration or new hosting infrastructure is required.
- Inspect existing source, AGENTS.md, README.md, content data and public assets before editing. Work from the actual application root (likely `portfolio-site`; verify first).
- Reuse existing components and styling. Avoid unnecessary dependencies.
- Website copy remains in English. Do not fabricate achievements, job titles, metrics, screenshots, dates or product functionality.
- Treat missing content as an owner-input dependency. Do not publish placeholder claims or fake links.
- Do not publish internal company materials, names, screenshots or data without authorization.
- Preserve original assets until the owner explicitly approves removal. Keep raw archives outside the public deployment when appropriate.
- Priorities: P0 = essential; P1 = recommended; P2 = optimization. These are proposed priorities, not recorded approvals.

## 2. Change request register

| ID | Priority | Location | Change |
|---|---|---|---|
| CR-01 | P0 | Hero | Update positioning |
| CR-02 | P0 | Hero / Innovate | Complete featured product case studies |
| CR-03 | P1 | Who is Linh? | Strengthen professional competencies |
| CR-04 | P1 | Who is Linh? | Simplify toolbox |
| CR-05 | P1 | Learn | Improve education and creative evidence |
| CR-06 | P0 | Innovate / Learn | Standardize case studies |
| CR-07 | P0 | Network | Add current professional experience |
| CR-08 | P1 | Horizon | Clarify personal and future direction |
| CR-09 | P0 | Global / Footer | Add contact and resume CTA |
| CR-10 | P2 | Global | Audit media and content |
| CR-11 | P0 | Product case studies | Preserve product screenshots and demos before hosting ends |

## CR-01 — Update personal positioning

**Problem:** Existing marketing-led tagline does not fully reflect current AI project delivery experience. Product Manager and Project Manager are distinct roles.

**Proposed changes**
- Replace the hero professional identity with `AI Project Management · Product Development` (capability positioning, not a formal job title).
- Proposed tagline: `Connecting business, people and technology to turn ideas into impactful AI solutions.`
- Retain the Digital Marketing background as supporting context.
- Verify the formal current job title and employment status with the owner before changing them.

**Acceptance:** Hero and About are consistent; no unsupported title or seniority claim; existing hero animation and navigation remain functional.

## CR-02 — Complete featured product case studies

| Product | Existing inventory | Action |
|---|---|---|
| Lumos Edu | Hero only | Add case study and product archive |
| KopyMatch | Hero only | Add case study and product archive |
| PathPlanner AI | Hero only | Add case study and product archive |
| Eucerin Skin Diary | Hero / Learn | Complete prototype evidence; reuse existing case study |
| AhaFood.ai | Hero / Innovate | Enrich existing case study and preserve prototype evidence |
| Task Radar | Not listed | Add only after disclosure approval |

- Every displayed featured product must link to a meaningful internal case study, not solely an external demo.
- Preserve the existing five featured products unless the owner approves changes to their selection or order.
- Label each project's verified maturity (Concept, Prototype, MVP, Production) separately from its demo availability (Live, Archived, Private).
- Do not create empty case studies or claim unverified features; keep incomplete entries unpublished or use a truthful existing project summary pending evidence.

**Acceptance:** Featured links resolve to internal content; demo availability is accurate; no unsupported production claims.

## CR-03 — Expand professional competencies

| Group | Proposed supporting skills (verify against actual work) |
|---|---|
| Project Management | Planning, milestones, risk and dependency management, delivery coordination |
| Business Analysis | Requirements elicitation, PRD, process mapping, acceptance criteria |
| AI Product & Prototyping | AI agents, prototyping, AI evaluation, human-in-the-loop |
| Stakeholder Management | Cross-functional collaboration, pilot coordination, product demonstrations |

Keep the four existing groups. Link to relevant case study evidence where practical. Avoid adding proficiency scores or unsupported technical skills.

**Acceptance:** Competencies remain concise and evidence-based.

## CR-04 — Simplify toolbox

Proposed primary tools:

| Group | Tools |
|---|---|
| Project & Business Management | Jira, Teams, Notion, Excel, PowerPoint |
| AI & Prototyping | ChatGPT, Gemini, Codex, VS Code, GitHub Copilot |
| Design & Creative | Figma, Canva, Illustrator, Photoshop, Premiere Pro |

Move NotebookLM, Antigravity, Stitch, Flow, Tripo and Word to secondary tools or contextual project evidence, subject to owner approval. Preserve their existing logo assets. Confirm Premiere Pro usage before associating it with specific work.

**Acceptance:** Primary toolbox has a clear hierarchy; tool descriptions explain actual usage, not inflated expertise.

## CR-05 — Improve education and creative evidence

- RMIT: verify official degree title and study dates.
- Dragon Capital: preserve existing recognition; clarify category, team achievement and individual contribution.
- Eucerin: preserve second-place recognition; add verified prototype captures and individual contribution.
- Figma gallery: replace missing evidence with actual prototype screenshots; storyboard remains contextual evidence, not proof of a working interface.
- Premiere page: confirm software used or leave software attribution unspecified.
- Illustrator / Photoshop: preserve existing coursework; prioritize the strongest examples without deleting originals.

**Acceptance:** Academic outcomes and personal contributions are clearly distinguished; missing evidence is tracked rather than fabricated.

## CR-06 — Standardize case study structure

Use a shared case study template appropriate to the project's type. Avoid forcing long-form content on small coursework projects.

1. Project title and one-line summary
2. Role, timeline, project type and verified maturity
3. Problem and target users
4. My contribution (separate from team work)
5. Solution, key decisions and process
6. Product walkthrough / evidence gallery
7. Outcome, deliverables, recognition or measured results
8. Optional live demo, video, prototype or repository links

For AI products, add AI capabilities or workflow explanation only when supported by evidence. Use the CR-11 archive pattern for digital products. Do not invent impact metrics.

**Acceptance:** Case studies demonstrate problem-solving and individual ownership, with credible visual evidence and consistent navigation.

## CR-07 — Add current professional experience

Proposed order in Network:
1. VinSmart Future — current internship (formal title and dates to confirm).
2. The Merry Luxury — Content Marketing Internship.
3. LY Gia Vien — Field Marketing Internship.

For VinSmart Future, use approved summaries of AI project coordination, planning, delivery management, stakeholder collaboration and AI product development. Do not expose internal project documentation, architecture, customer data, confidential metrics or screenshots. Task Radar is subject to explicit publication approval; otherwise omit or use an approved anonymized description.

**Acceptance:** Current experience is visible and prioritized; no confidential information or misrepresented responsibilities.

## CR-08 — Redefine Horizon

- Retain RMIT Billiards Club as personal/extracurricular evidence under `Beyond Work`.
- Add `What's Next` covering owner-approved career direction, AI learning and professional aspirations.
- Review `rmit-event.jpg` for relevance before referencing it.

**Acceptance:** The chapter combines personality and forward direction without inventing future commitments.

## CR-09 — Add contact and conversion

- Add a contact section or footer with a concise invitation to connect.
- Candidate links: Email, LinkedIn, GitHub, Resume.
- Publish only owner-supplied and verified URLs/files. Hide unavailable links rather than showing dummy buttons.
- Proposed heading: `Let's build something meaningful.`
- Confirm whether the owner wants an availability/job-seeking statement before publishing one.

**Acceptance:** Contact controls are functional, accessible and accurate; resume is the approved public version.

## CR-10 — Media and content cleanup

- Audit the 192 AVIF hero frames for transfer size, loading behavior and mobile performance; do not remove or regenerate them blindly.
- Retain original/resized images where they support responsive delivery or archival preservation.
- Identify unused assets and report them for owner review; do not delete them automatically.
- Lazy-load noncritical galleries and video embeds; preserve hero performance.
- Add useful alt text, captions and appropriate image dimensions.
- Check all internal and external links, case study routing and missing asset references.
- Review certificates and images for personal or confidential information.
- Update the content inventory after implementation to match the actual source.

**Acceptance:** No new broken references, unnecessary duplicate public downloads or loss of original evidence; performance checked against a baseline.

## CR-11 — Product Archive & Screenshot Preservation

### Objective

Some products may stop being hosted. Preserve their real interfaces and functionality evidence now, so recruiters can explore the portfolio without depending on live servers.

### 11.1 Capture before shutdown — highest urgency

Capture the live product or authorized local version before server access ends. If a website is already unavailable, recover from existing screenshots, Figma prototypes, approved demo recordings or a functioning local build. Do not reconstruct missing UI and present it as original evidence.

| Product | Proposed capture plan (only screens that actually exist) | Status |
|---|---|---|
| Lumos Edu | Landing, primary education workflow, key user screens, representative result/dashboard | Needs capture / access confirmation |
| KopyMatch | Landing, core workflow, inputs and outputs, key interaction states | Needs capture / access confirmation |
| PathPlanner AI | Landing, planning inputs, generated plan, relevant follow-up screens | Needs capture / access confirmation |
| Eucerin Skin Diary | Existing Figma prototype, main diary/checklist workflow and relevant states | Needs capture |
| AhaFood.ai | Existing Figma screens, key customer journey and relevant screens | Review existing evidence |
| Task Radar | Approved demo screens only, with synthetic or authorized data | Blocked by disclosure approval |

The proposed screens are a capture checklist, not a claim that these features already exist. Confirm the actual product flows first.

### 11.2 Capture standards

- Target 5–8 distinct screenshots per substantial product, adjusted to its real scope; avoid padding with duplicates.
- Capture the landing page, main flow, meaningful interaction states and final output where available.
- Use consistent desktop viewport dimensions (suggested 1440 × 900). For Lumos Edu and KopyMatch, use desktop product imagery only; their existing mobile captures remain archival and are not case-study gallery selections.
- Capture full pages or specific elements where more readable than viewport screenshots.
- Use synthetic/demo data and authorized accounts; mask PII, credentials, private URLs and confidential records before publishing.
- Preserve original screenshots as PNG; generate optimized WebP/AVIF display copies when helpful. Keep text legible.
- Record capture date, source (live/local/Figma), viewport, and a factual caption for each image.
- Optional: record a short walkthrough of the actual product; store an authorized durable copy rather than relying exclusively on the original website.

### 11.3 Capture tooling

Preferred: Playwright for repeatable browser screenshots. Manual captures are acceptable for interactions that require owner login, MFA, or visual judgment. Figma export is appropriate for design-only prototypes.

Example only (not executed; actual selectors and URLs must be supplied):

```ts
await page.goto(productUrl);
await page.locator(readySelector).waitFor({ state: 'visible' });
await page.screenshot({ path: outputPath, fullPage: false });
```

Use explicit readiness checks for dynamic data, fonts and images. Capture each relevant UI state after the required user actions. Do not bypass authentication or store credentials/session state in the repository. Keep capture automation separate from the production portfolio; no browser automation runtime is required on the deployed website.

### 11.4 Archive UI

Each substantial product case study should have a `Product Walkthrough` section:

- Large lead screenshot with a short product overview.
- Swipeable screenshot gallery with previous/next controls, thumbnail navigation or slide indicators, keyboard support and captions.
- Optional click-to-expand view for dense UI screenshots.
- Sequence screenshots in the order a user would experience the product, not arbitrary file order.
- Optional short demo video with poster image and manual playback.
- Show `Archived Demo` when the original product is no longer hosted; provide `View Walkthrough` as the main action.
- Show `Live Demo` only when a verified public URL is available. Never require a live server to render the gallery.
- Clearly identify Figma prototypes versus working application captures.
- Do not use an iframe of the original website as the sole product evidence.

### 11.5 Suggested asset organization

Adapt paths to existing conventions after inspecting source. Example:

```text
public/
  media/
    03-innovate/
      lumos-edu/
        01-overview.webp
        02-primary-flow.webp
        03-result.webp
        demo-poster.webp
      kopymatch/
      pathplanner-ai/
```

Store raw masters in a separate owner-controlled archive (with backups), not necessarily in the deployed public directory. Eucerin assets can stay under Learn. Avoid duplicating shared assets across chapters.

Suggested content model (adapt to the existing schema):

```ts
type ProductArchive = {
  availability: 'live' | 'archived' | 'private' | 'unknown';
  liveUrl?: string;
  capturedAt?: string; // ISO date
  screenshots: {
    src: string;
    alt: string;
    caption: string;
    source: 'live' | 'local' | 'figma';
    capturedAt?: string;
  }[];
  demoVideoUrl?: string;
};
```

Do not commit example paths or dummy data as though they were real assets.

### 11.6 Acceptance criteria

- Every archived product with approved evidence has a working local-media gallery.
- Blocking the original product domain does not break the internal case study, screenshot gallery or navigation.
- Images load from portfolio-controlled assets; optional video failure does not prevent screenshot viewing.
- Gallery works on desktop and mobile and supports keyboard navigation.
- Captions reflect actual screens and distinguish prototypes from implemented products.
- Live links are hidden when unavailable; no fabricated screenshots or inaccessible placeholder media are published.
- Raw approved evidence is backed up independently of the original product hosting.

## 3. Proposed content architecture

| Chapter | Content |
|---|---|
| 00 — Hero | Identity, positioning, featured products |
| 01 — Who is Linh? | About, current role, competencies, toolbox |
| 02 — Learn | Education, academic achievements, creative work, Eucerin case study |
| 03 — Innovate | Digital products and product archives; MET EV, Zest Aroma, EcoRope |
| 04 — Network | Professional experience |
| 05 — Horizon | Beyond Work, What's Next |
| Global footer | Contact and resume |

## 4. Implementation sequence

- [ ] Phase 0 — Inspect current source and dependencies; inventory routes, content, asset references and existing gallery components.
- [ ] Phase 1 — Preserve at-risk product evidence (CR-11 capture). Do this before cosmetic changes or server shutdown.
- [ ] Phase 2 — Implement shared case study/gallery structure and complete available featured products (CR-02, CR-06, CR-11 UI).
- [ ] Phase 3 — Update Hero, competencies, toolbox and current experience (CR-01, CR-03, CR-04, CR-07).
- [ ] Phase 4 — Update Learn, Horizon and contact (CR-05, CR-08, CR-09).
- [ ] Phase 5 — Media audit and regression testing (CR-10).

Implementation can proceed with verified content while owner-input tasks remain blocked. Do not mark a CR complete when essential evidence is missing.

## 5. Owner input / dependencies

| Required input | Affected CR | Status |
|---|---|---|
| Product URLs, local builds or Figma access for Lumos, KopyMatch, PathPlanner and other prototypes | 02, 11 | Pending |
| Existing screenshots, videos and original product assets | 05, 06, 11 | Pending inventory |
| Actual product features, roles, timelines and outcomes | 02, 06 | Pending verification |
| Formal internship title, dates and approved public description | 01, 07 | Pending |
| Permission to publish Task Radar or other internal project materials | 02, 07, 11 | Pending approval |
| RMIT degree details and individual academic contributions | 05 | Pending |
| Premiere Pro usage confirmation | 04, 05 | Pending |
| Contact links, public resume and career direction | 08, 09 | Pending |

## 6. Definition of done

- [ ] Approved CRs implemented; unapproved content changes excluded.
- [ ] No fabricated claims, credentials, media or links.
- [ ] Internal routes, gallery and CTA controls tested.
- [ ] Archived case studies tested with original product hosts unavailable.
- [ ] Desktop/mobile layouts and keyboard accessibility checked.
- [ ] Run the project's actual lint, type-check, build and test scripts where configured; report commands and results, including failures. Do not invent passing results.
- [ ] Existing hero animation and unaffected chapters preserved.
- [ ] Content inventory updated to reflect implementation.
- [ ] Final handoff lists changed files, completed CRs, pending assets, owner decisions and blockers.

## 7. Coding agent handoff

Implement this document incrementally. First report the existing structure, reusable components, missing inputs and proposed file changes. Preserve at-risk assets as the first operational priority. Do not assume every proposed copy edit is approved. For content requiring owner input, prepare the reusable structure without publishing unsupported claims. No dependency migration, broad redesign or destructive asset cleanup without separate approval.

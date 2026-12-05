# Portfolio Change Plan — Stepwise Approval

**Prepared:** 5 December 2026  
**Source of truth:** [`CHANGE-REQUEST.md`](CHANGE-REQUEST.md), [`PORTFOLIO_CHANGE_REQUESTS.md`](PORTFOLIO_CHANGE_REQUESTS.md), [`PORTFOLIO_CR12_INTERACTIVE_LINH.md`](PORTFOLIO_CR12_INTERACTIVE_LINH.md), [`DESIGN_AUDIT.md`](DESIGN_AUDIT.md), [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md), [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md), [`portfolio-site/design-qa.md`](portfolio-site/design-qa.md), `AGENTS.md`, and the latest owner prompts in this thread.

## Working agreement

- Every step below needs explicit approval in this thread before implementation. Approval applies only to that step.
- Keep work local. Do not commit, push or deploy unless requested.
- Before editing, record the approved step and its acceptance criteria in this file.
- After each approved step, append a dated report here: scope/files changed, before/after summary, tests and results, screenshot links, bugs found, and bug-fix proposal/status.
- Always run the step's required tests. If a test fails, stop that step, document the failure and propose a bounded fix as a new approval item before applying the fix. Do not hide failures or roll back unrelated user changes.
- Produce before/after screenshots for visual work at desktop and mobile, plus tablet when layout changes. Include interaction state captures when interactions change. Store captures under `docs/change-reports/<step-id>/` and link them in this file.
- For nonvisual changes, provide relevant route/data/test evidence and state why a screenshot does not apply.
- Keep an approval log with `Proposed`, `Approved`, `Implemented`, `Needs fix approval`, or `Complete` status for every item.

## Current baseline

- App root: `portfolio-site/`; Next.js App Router and existing routes/chapter anchors.
- Current worktree contains earlier owner/assistant changes. Treat them as existing work; do not reset or overwrite blindly.
- Current plan already selects direction C (dark cinematic hybrid), and the static H01 preview proposes separate cards for About, Learn, Innovate, Network and Horizon.
- The owner additionally wants scroll-led timelines for Innovate and Network. Use only sourced dates; Network experience dates are not currently verified.
- `product-captures/` has been moved under `portfolio-site/public/product-captures/2026-12-05/`; desktop Lumos and KopyMatch galleries exclude their mobile captures by owner direction.
- Latest verification recorded in thread: build and lint pass; representative public asset URLs return 200. Baseline visual QA still needs browser captures against the live local app.

## Proposed approval sequence

| Step | Scope | Approval gate and deliverable | Status |
|---|---|---|---|
| S00 | Baseline audit | Capture current app at desktop/tablet/mobile, inventory current routes/assets, confirm running app and record test baseline. No app edits. | Proposed |
| S01 | H02 index | Implement the approved dark LINH index after the existing cinematic hero: preview on hover/focus, click/tap opens distinct chapter cards, card links, Back/Escape and keyboard behavior. | Proposed |
| S02 | H03 navigation/responsive | Direct chapter access, mobile/touch index, resolve measured overflow and verify back/forward routes. | Proposed |
| S03 | H04 About | About layout, competencies and toolbox presentation; preserve facts and all 21 tools. Resolve location discrepancy only with owner-provided wording. | Proposed |
| S04 | H05 Learn | Education/story index, evidence galleries and sourced recognition/contribution copy. | Proposed |
| S05 | H06 Innovate | Featured project cards and scroll-led project timeline/archive; labels use verified years/status only. | Proposed |
| S06 | H07 Network | Experience timeline with selected milestone panel and evidence; do not publish unverified dates or confidential VinSmart material. | Proposed |
| S07 | H08 Horizon | Billiards project photo journal and approved future-direction/contact close. | Proposed |
| S08 | H09 case studies | Detail-page template refinements using supplied contribution content, accurate media labels, galleries and navigation. Review one Learn and one Innovate page per approval. | Proposed |
| S09 | CR-09 contact | Verify and implement supplied public contact/resume actions; hide unavailable destinations. | Proposed |
| S10 | H10 motion/performance | Approved transitions, reduced-motion/accessibility pass and performance review. No new animation dependency without separate approval. | Proposed |
| S11 | CR-10 cleanup | Link/asset/alt/caption audit and inventory update. Report unused assets; do not delete without approval. | Proposed |

Dependencies: S00 precedes visual implementation. S01 and S02 precede chapter rework. S04–S08 preserve the existing chapter and detail routes. A bug fix discovered in any step becomes a separate `B-<step>-<n>` approval item with reproduction, root cause, proposed change, and regression tests.

## Required verification per implementation step

1. Run the agreed functional tests (existing test suite plus meaningful tests for changed behavior); add tests for new interactions/routes/data behavior.
2. Run `npm run build`, `npm run lint`, and `git diff --check` from the appropriate roots.
3. Smoke-test affected routes and all changed asset URLs.
4. Capture before/after desktop and mobile screenshots; include tablet and interaction screenshots where relevant. Compare and record visible regressions.
5. Report exact commands/results, screenshot paths, any outstanding defects, and the next approval request.

## Approval log

| Date | Step | Owner decision | Scope approved |
|---|---|---|---|
| 2026-12-05 | Direction C | Approved earlier in thread | Visual direction only; implementation still stepwise |
| 2026-12-05 | LINH opens chapter cards | Requested earlier in thread | Included in proposal; no app implementation approval recorded |
| 2026-12-05 | Scroll-led Innovate/Network timelines | Requested earlier in thread | Included in S05/S06; implementation approval pending |

## Implementation reports

No implementation step has been approved under this plan yet. Prior local work is preserved as existing work and is not counted as a step report.

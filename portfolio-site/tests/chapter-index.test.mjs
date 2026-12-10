import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const baseUrl = process.env.BASE_URL ?? "http://localhost:5173";

test("LINH chapter index renders all chapters and existing destinations", async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200, "home page should respond successfully");
  const html = await response.text();
  assert.match(html, /data-chapter-index/, "chapter index should render after the cinematic hero");
  assert.ok(html.indexOf('data-chapter-index') > html.indexOf('data-hero-visual'), "index should follow the visual-only cinematic hero");
  assert.doesNotMatch(html, /data-opening-products|class="cover-name"|class="cover-role"|class="cover-tagline"/, "hero should not repeat the identity or project showcase below LINH");
  assert.doesNotMatch(html, /class="portfolio-section frame section-about"|class="learn-chapter frame"|id="innovate"|id="network"|id="horizon"/, "long chapter sections should not continue below the LINH index on the home page");

  for (const chapter of ["about", "learn", "innovate", "network", "horizon"]) {
    assert.match(html, new RegExp(`data-chapter-trigger="${chapter}"`), `${chapter} should have a selectable chapter trigger`);
    assert.match(html, new RegExp(`data-chapter-collection="${chapter}"`), `${chapter} should have its own collection`);
  }
  for (const href of [
    "/learn/dcc-dragon-capital",
    "/learn/dmsp-eucerin",
    "/learn/illustrator",
    "/learn/photoshop",
    "/learn/figma",
    "/learn/premiere-pro",
    "/projects/lumos-edu",
    "/projects/kopymatch",
    "/projects/pathplanner-ai",
    "/projects/ahafood-ai",
    "/projects/merry-luxury",
    "/projects/ly-gia-vien",
    "/projects/rmit-billiards-club",
    "/projects/rmit-billiards-club",
  ]) {
    assert.ok(html.includes(`href="${href}"`), `chapter collection should link to ${href}`);
  }
  assert.doesNotMatch(html, /href="\/learn\/rmit-university"/, "RMIT should not take a standalone card in Learn");
  assert.match(html, /Digital Content Creation \(Digital Video\)/, "DCC card should name the course project clearly");
  assert.match(html, /Dragon Capital client project · 2024/, "DCC card should state the client and verified year");
  assert.match(html, /class="[^"]*learnStoryOutcome[^"]*">Second Prize/, "DMSP card should show the exact award in a separate outcome badge");
  assert.match(html, /Project: Eucerin · 2026/, "DMSP card should keep its project detail separate from the award");
  assert.match(html, /Digital Marketing Strategy &amp; Planning/, "DMSP card should name the course project clearly");
  assert.match(html, /Project: Eucerin · 2026/, "DMSP card should state the client and verified year");
  assert.match(html, /Social Business Creation 2024 · 9th Edition · Montréal/, "Learn should include the verified Social Business Creation recognition");
  assert.match(html, /RMIT University Vietnam/ , "education summary should remain accessible without its own Learn card");
  assert.match(html, /data-innovate-groups/, "Innovate projects and competitions should share one balanced layout container");
  assert.match(html, /data-innovate-projects[\s\S]*?Projects/, "Innovate projects should have their own group heading");
  assert.match(html, /Competitions &amp; Awards/, "competition outcomes should have a distinct group heading beside projects");
  const vaicAwardRow = html.match(/<a[^>]*class="[^"]*competitionRow"[^>]*>[\s\S]*?<strong>Vietnam AI Challenge 2026 \(VAIC\)<\/strong>[\s\S]*?<\/a>/)?.[0];
  assert.ok(vaicAwardRow, "VAIC should render as one competition row");
  assert.match(vaicAwardRow, /Project: <!-- -->ScamGraph Expert Agent/, "VAIC row should name its project");
  assert.match(vaicAwardRow, /Top 10 \(Finalist\)/, "VAIC row should show its outcome badge");
  const aboutResponse = await fetch(new URL("/about", baseUrl));
  assert.equal(aboutResponse.status, 200, "About detail page should respond successfully");
  const aboutHtml = await aboutResponse.text();
  assert.match(aboutHtml, /about-cover\.jpg/, "About cover should use the supplied portrait");
  assert.match(aboutHtml, /alt="Linh at RMIT University Vietnam"/, "About portrait should have useful alternative text");
  assert.match(aboutHtml, /<h1[^>]*>Who is Linh\?/, "About detail page should have one clear page heading");
  assert.match(aboutHtml, /Bachelor of Digital Marketing/, "About should include the verified degree");
  assert.match(aboutHtml, /Oct 2022–May 2026/, "About should include the supplied study dates");
  assert.match(aboutHtml, /07<!-- --> tools/, "toolbox categories should show their counts without changing their groups");

  for (const [slug, title, award, year] of [
    ["dcc-dragon-capital", "Digital Content Creation (Digital Video)", "Winner", "2024"],
    ["dmsp-eucerin", "Digital Marketing Strategy &amp; Planning", "Second Prize", "2026"],
  ]) {
    const detailResponse = await fetch(new URL(`/learn/${slug}`, baseUrl));
    assert.equal(detailResponse.status, 200, `${slug} detail route should respond successfully`);
    const detailHtml = await detailResponse.text();
    assert.ok(detailHtml.includes(title), `${slug} detail page should identify the course project`);
    assert.match(detailHtml, new RegExp(year), `${slug} detail page should show the CV year`);
    assert.match(detailHtml, new RegExp(award), `${slug} detail page should retain the verified award`);
  }

  const source = readFileSync(new URL("../src/sections/00-hero/ChapterIndex.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(source, /[↗←↓]/, "navigation arrows should use the refined line icon, not text glyphs");
  assert.match(source, /function ArrowMark/, "navigation should share one custom minimal arrow mark");
  assert.match(source, /event\.key !== "Escape"/, "open collections should support Escape to close");
  assert.match(source, /onPointerEnter=\{\(\) => selectPreview\(chapter\)\}/, "hovering a chapter letter should switch the preview collection");
  assert.match(source, /indexRef\.current\?\.contains\(document\.activeElement\)/, "pointer exit should not reset a preview while keyboard focus is inside the index");
  assert.match(source, /className=\{styles\.approvedFeature\}/, "preview should feature a large project scene");
  assert.match(source, /className=\{styles\.approvedStoryList\}/, "preview should list all chapter stories beside the featured scene");
  assert.match(source, /activeChapter\.cards\.map\(\(card, index\)/, "the story list should include every card for the active chapter");
  assert.match(source, /onPointerEnter=\{\(\) => selectCardPreview\(index\)\}/, "hovering a story should update the featured scene");
  assert.match(source, /onFocus=\{\(\) => selectCardPreview\(index\)\}/, "keyboard focus should update the featured scene");
  assert.match(source, /onClick=\{\(\) => selectPreview\(chapter\)\}/, "selecting a chapter letter should preview that chapter");
  assert.match(source, /scrollIntoView\(/, "opening a chapter from a direct URL should bring the index into view");
  assert.match(source, /backRef\.current\?\.focus\(\{ preventScroll: true \}\)/, "opening a collection should move focus to its back control without overriding chapter scroll");
  assert.match(source, /triggerRefs\.current\.get\(restoringId\)\?\.focus\(\)/, "closing should return focus to the selected chapter trigger");
  assert.match(source, /data-learn-showcase/, "Learn collection should use its featured story and full index layout");
  assert.match(source, /data-learn-feature/, "the featured scene should expose the selected Learn story");
  assert.match(source, /onPointerEnter=\{\(\) => setLearnCardIndex\(index\)\}/, "hovering a Learn story should update the featured scene");
  assert.match(source, /onFocus=\{\(\) => setLearnCardIndex\(index\)\}/, "keyboard focus should update the featured scene");
  assert.match(source, /href=\{card\.href\}[\s\S]*?className=\{styles\.learnStoryLink\}/, "every story title should remain a direct link to its detail page");
});

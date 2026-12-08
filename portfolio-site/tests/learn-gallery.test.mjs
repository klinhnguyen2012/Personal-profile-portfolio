import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const gallerySource = readFileSync(new URL("../src/sections/02-learn/LearnMediaGallery.tsx", import.meta.url), "utf8");
const detailSource = readFileSync(new URL("../src/sections/02-learn/LearnDetail.tsx", import.meta.url), "utf8");
const styleSource = readFileSync(new URL("../src/styles/globals.css", import.meta.url), "utf8");
const learnContent = readFileSync(new URL("../src/sections/02-learn/content.ts", import.meta.url), "utf8");
const learnChapter = readFileSync(new URL("../src/sections/02-learn/LearnChapter.tsx", import.meta.url), "utf8");
const innovateContent = readFileSync(new URL("../src/sections/03-innovate/project-content.ts", import.meta.url), "utf8");
const networkContent = readFileSync(new URL("../src/sections/04-network/project-content.ts", import.meta.url), "utf8");
const portfolioSection = readFileSync(new URL("../src/components/PortfolioSection.tsx", import.meta.url), "utf8");

test("Learn detail galleries provide an accessible image viewer", () => {
  assert.match(detailSource, /LearnMediaGallery media=\{images\}/, "project case studies should use the interactive media gallery");
  assert.match(detailSource, /LearnMediaGallery media=\{page\.gallery\}/, "creative Learn pages should use the interactive media gallery");
  assert.match(gallerySource, /showModal\(\)/, "the image viewer should use the native modal dialog");
  assert.match(gallerySource, /aria-label=\{`Open image/, "gallery images should have an accessible open action");
  assert.match(gallerySource, /data-gallery-previous/, "the viewer should expose previous-image navigation");
  assert.match(gallerySource, /data-gallery-next/, "the viewer should expose next-image navigation");
  assert.match(gallerySource, /ArrowLeft.*showPrevious/s, "left arrow should browse to the previous image");
  assert.match(gallerySource, /ArrowRight.*showNext/s, "right arrow should browse to the next image");
  assert.match(gallerySource, /onTouchEnd/, "mobile users should be able to swipe between images");
  assert.match(gallerySource, /onCancel/, "Escape should close the native image viewer");
  assert.match(styleSource, /\.learn-lightbox:not\(\[open\]\)\s*\{\s*display:\s*none/, "the dialog should stay hidden until opened");
  assert.match(styleSource, /prefers-reduced-motion:\s*reduce[\s\S]*learn-gallery-trigger img/, "gallery image motion should respect reduced-motion preference");
});

test("Learn previews use evidence from the matching project", () => {
  assert.match(learnContent, /slug: "dcc-dragon-capital"[\s\S]*?previewImage: "\/02-learn\/dcc-team-presentation\.jpg"/);
  assert.match(learnContent, /slug: "dmsp-eucerin"[\s\S]*?previewImage: "\/02-learn\/dmsp-team-award\.jpg"/);
  assert.match(learnContent, /slug: "premiere-pro"[\s\S]*?previewImage: "\/02-learn\/premiere\/video-thumbnail\.jpg"/);
  assert.match(learnChapter, /src=\{page\.previewImage\}/, "achievement cards should use their explicitly selected preview image");
  assert.match(learnChapter, /const preview = page\.previewImage \?\? media\?\.src/, "creative cards should prefer a project-specific preview image");
  assert.doesNotMatch(learnChapter, /dmsp-video-thumb/, "video previews should not reuse the DMSP thumbnail for other projects");
});

test("competition and experience cards use concise names and clear outcomes", () => {
  assert.match(innovateContent, /title: "Marketing Challengers"[\s\S]*?outcome: "Top 30/);
  assert.match(innovateContent, /title: "Social Business Creation"[\s\S]*?outcome: "Semi-finalist/);
  assert.match(innovateContent, /title: "ScamGraph Expert Agent"[\s\S]*?outcome: "Top 10 \(Finalist\) · Vietnam AI Challenge 2026"/);
  assert.match(innovateContent, /title: "NOVI"[\s\S]*?role: "Project Manager · 2026"/);
  assert.match(innovateContent, /title: "LumosEdu \(Lab029s\)"/);
  assert.match(innovateContent, /title: "Vietnam AI Challenge 2026 \(VAIC\)"[\s\S]*?product: "ScamGraph Expert Agent"[\s\S]*?outcome: "Top 10 \(Finalist\)"/);
  assert.match(innovateContent, /export const innovateShowcaseProjects = innovateProjects\.filter\(\(project\) => !project\.competitionOnly\)/);
  assert.match(portfolioSection, /function CompetitionList[\s\S]*?Project: \{item\.product\}[\s\S]*?item\.outcome/);
  assert.match(portfolioSection, /Competitions/);
  assert.match(innovateContent, /Top 15 · DECIC 2026/);
  assert.match(innovateContent, /Finalist · HaUI Entrepreneurship Competition/);
  assert.match(networkContent, /category: "Project Management Intern · PMO AI"[\s\S]*?title: "VinSmart Future – KDVHGSM-DL&AI"/);
  assert.match(networkContent, /category: "Content Marketing Intern"[\s\S]*?title: "The Merry Luxury"/);
  assert.match(networkContent, /category: "Field Marketing Intern"[\s\S]*?title: "Ly Gia Vien"/);
  assert.match(learnChapter, /learn-achievement-top[\s\S]*?page\.award/);
});

import Image from "next/image";
import LearningResources from "./LearningResources";
import { LearnLink } from "./LearnNavigation";
import { learnPages, type AchievementLearnPage, type CreativeLearnPage, type CreativeSuitePage } from "./content";
import { projects } from "../../lib/projects";
import { getImageDimensions } from "../../lib/image-dimensions";

function AchievementCard({ page, index }: { page: AchievementLearnPage; index: number }) {
  const project = projects.find((item) => item.slug === page.projectSlug);
  if (!project?.cover) return null;
  return (
    <LearnLink className="learn-achievement" href={`/learn/${page.slug}`}>
      <div className="learn-achievement-image">
        <Image
          src={page.previewImage}
          alt={page.previewImageAlt}
          fill
          sizes="(max-width: 42rem) 100vw, (max-width: 68rem) 100vw, 55vw"
          loading="lazy"
        />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="learn-achievement-copy">
        <div className="learn-achievement-top"><span>{page.cardTitle} · {page.year}</span><strong>{page.award}</strong></div>
        <h3>{page.client}</h3>
        <p>{page.cardDescription}</p>
        <span className="learn-arrow" aria-hidden="true">↗</span>
      </div>
    </LearnLink>
  );
}

function CreativeCard({ page, index }: { page: CreativeLearnPage | CreativeSuitePage; index: number }) {
  const media = page.kind === "creative" ? page.gallery[0] : undefined;
  const preview = page.kind === "creative-suite" ? "/02-learn/certificates/figma-certificate.jpg" : page.previewImage ?? media?.src;
  return (
    <LearnLink className="learn-creative" href={`/learn/${page.slug}`}>
      <div className="learn-creative-image">
        {preview ? (
          <Image
            src={preview}
            alt={page.kind === "creative-suite" ? "Figma certificate representing four creative tool certificates" : page.previewImageAlt ?? media?.alt ?? `${page.title} work preview`}
            fill
            sizes="(max-width: 42rem) 100vw, 50vw"
            loading="lazy"
          />
        ) : <span className="learn-creative-empty">Work sample needed</span>}
        <span className="learn-creative-number">0{index + 1}</span>
        <span className="learn-creative-logo">
          {page.kind === "creative" && <Image src={page.logo} alt="" {...getImageDimensions(page.logo)} sizes="2.55rem" loading="lazy" />}
        </span>
      </div>
      <div className="learn-creative-label"><span><strong>{page.title}</strong><small>{page.discipline}</small></span><span aria-hidden="true">↗</span></div>
      {page.kind === "creative" && page.placeholder && <span className="learn-placeholder-label">Screen captures needed</span>}
    </LearnLink>
  );
}

export default function LearnChapter() {
  const achievements = learnPages.filter((item): item is AchievementLearnPage => item.kind === "achievement");
  const mergedSlugs = new Set(["illustrator", "photoshop", "figma", "premiere-pro"]);
  const creative = learnPages.filter((item): item is CreativeLearnPage | CreativeSuitePage => item.kind === "creative-suite" || (item.kind === "creative" && !mergedSlugs.has(item.slug)));
  return (
    <section className="learn-chapter frame" id="learn" aria-labelledby="learn-title">
      <div className="section-meta"><span>02 / EDUCATION &amp; GROWTH</span><span>Portfolio</span></div>
      <header className="learn-heading"><div><p className="learn-kicker">Study · Projects · Practice</p><h2 id="learn-title">Learn<span>.</span></h2></div><p>Learning beyond the classroom.</p></header>

      <section className="learn-subsection" aria-labelledby="learn-awards-title" data-reveal>
        <div className="learn-subheading"><p className="learn-kicker">Selected outcomes</p><h3 id="learn-awards-title">Projects &amp; recognition</h3></div>
        <div className="learn-achievement-grid">{achievements.map((page, index) => <AchievementCard key={page.slug} page={page} index={index} />)}</div>
      </section>

      <section className="learn-subsection learn-creative-section" aria-labelledby="learn-creative-title" data-reveal>
        <div className="learn-subheading"><p className="learn-kicker">Selected coursework</p><h3 id="learn-creative-title">Creative practice</h3></div>
        <div className="learn-creative-grid">{creative.map((page, index) => <CreativeCard key={page.slug} page={page} index={index} />)}</div>
      </section>

      <LearningResources />
    </section>
  );
}

import Image from "next/image";
import LearningResources from "./LearningResources";
import { LearnLink } from "./LearnNavigation";
import { learnPages, type AchievementLearnPage, type CreativeLearnPage } from "./content";
import { projects } from "../../lib/projects";
import { getImageDimensions } from "../../lib/image-dimensions";

function AchievementCard({ page, index }: { page: AchievementLearnPage; index: number }) {
  const project = projects.find((item) => item.slug === page.projectSlug);
  if (!project?.cover) return null;
  return (
    <LearnLink className="learn-achievement" href={`/learn/${page.slug}`}>
      <div className="learn-achievement-image">
        <Image
          src={project.cover.thumbnail ?? project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(max-width: 42rem) 100vw, (max-width: 68rem) 100vw, 55vw"
          loading="lazy"
        />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="learn-achievement-copy">
        <p className="learn-eyebrow">{page.client}<span>{page.award}</span></p>
        <h3>{project.title}</h3>
        <p>{page.cardDescription}</p>
        <span className="learn-arrow" aria-hidden="true">↗</span>
      </div>
    </LearnLink>
  );
}

function CreativeCard({ page, index }: { page: CreativeLearnPage; index: number }) {
  const media = page.gallery[0];
  const videoThumb = page.videos?.[0] ? "/02-learn/dmsp-video-thumb.jpg" : undefined;
  const preview = media?.src ?? videoThumb;
  return (
    <LearnLink className="learn-creative" href={`/learn/${page.slug}`}>
      <div className="learn-creative-image">
        {preview ? (
          <Image
            src={preview}
            alt={media?.alt ?? `${page.title} work preview`}
            fill
            sizes="(max-width: 42rem) 100vw, 50vw"
            loading="lazy"
          />
        ) : <span className="learn-creative-empty">Work sample needed</span>}
        <span className="learn-creative-number">0{index + 1}</span>
        <span className="learn-creative-logo">
          <Image
            src={page.logo}
            alt=""
            {...getImageDimensions(page.logo)}
            sizes="2.55rem"
            loading="lazy"
          />
        </span>
      </div>
      <div className="learn-creative-label"><span><strong>{page.title}</strong><small>{page.discipline}</small></span><span aria-hidden="true">↗</span></div>
      {page.placeholder && <span className="learn-placeholder-label">Screen captures needed</span>}
    </LearnLink>
  );
}

export default function LearnChapter() {
  const achievements = learnPages.filter((item): item is AchievementLearnPage => item.kind === "achievement");
  const creative = learnPages.filter((item): item is CreativeLearnPage => item.kind === "creative");
  return (
    <section className="learn-chapter frame" id="learn" aria-labelledby="learn-title">
      <div className="section-meta"><span>02 / EDUCATION &amp; GROWTH</span><span>Portfolio</span></div>
      <header className="learn-heading"><div><p className="learn-kicker">Study · Projects · Practice</p><h2 id="learn-title">Learn<span>.</span></h2></div><p>Learning beyond the classroom.</p></header>

      <div className="learn-education" aria-label="Education" data-reveal>
        <Image
          src="/02-learn/rmit-university-logo.svg"
          alt="RMIT University"
          {...getImageDimensions("/02-learn/rmit-university-logo.svg")}
          sizes="6.5rem"
          loading="lazy"
        />
        <div><strong>RMIT University</strong><span>Digital Marketing</span></div>
        <span className="learn-education-years">2022–2026</span>
      </div>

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

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { CompetitionRecognition, FutureProject, PortfolioProject, PortfolioSection as SectionId } from "../lib/projects";

const titles: Record<SectionId, { number: string; name: string; intro: string }> = {
  learn: { number: "02", name: "Learn", intro: "Coursework and academic projects that shaped my approach." },
  innovate: { number: "03", name: "Innovate", intro: "Product and business challenges explored through research, strategy, and teamwork." },
  network: { number: "04", name: "Network", intro: "Experience built through internships and collaboration." },
  horizon: { number: "05", name: "Horizon", intro: "Personal projects, experiments, and what I want to explore next." },
};

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article className="project-card">
      <Link className="project-card-link" href={`/projects/${project.slug}`} style={{ viewTransitionName: `project-${project.slug}` }} aria-label={`Read case study: ${project.title}`}>
        <div className="project-card-media">
          {project.cover ? (
            <Image
              src={project.cover.thumbnail ?? project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(max-width: 42rem) 100vw, (max-width: 68rem) 50vw, 40vw"
              loading="lazy"
            />
          ) : (
            <div className="project-card-art" aria-hidden="true"><span>{project.title}</span></div>
          )}
          <span className="project-card-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="project-card-body">
          <div className="project-card-meta"><span>{project.category}</span>{project.outcome && <strong>{project.outcome}</strong>}</div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <span className="project-card-action">View case study <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </article>
  );
}

function FutureCard({ project }: { project: FutureProject }) {
  return (
    <Link className="future-project-card" href={`/projects/${project.slug}`}>
      <span className="future-project-mark" aria-hidden="true">+</span>
      <span className="project-overline">More work coming soon</span>
      <strong>{project.title}</strong>
      <span>{project.summary}</span>
      <span className="future-project-action">Open project page <span aria-hidden="true">↗</span></span>
    </Link>
  );
}

function CompetitionList({ items }: { items: CompetitionRecognition[] }) {
  if (!items.length) return null;
  return (
    <section className="competition-section" aria-labelledby="competition-title">
      <div className="competition-heading">
        <div><p className="project-overline">Recognition</p><h3 id="competition-title">Competitions</h3></div>
        <p>Competition results, with the project they recognized.</p>
      </div>
      <div className="competition-list">
        {items.map((item) => (
          <Link className="competition-row" href={`/projects/${item.projectSlug}`} key={`${item.title}-${item.projectSlug}`}>
            <span className="competition-year">{item.year}</span>
            <span className="competition-copy"><strong>{item.title}</strong><span>Project: {item.product}</span></span>
            <span className="competition-result">{item.outcome}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function PortfolioSection({
  id,
  projects,
  futureProject,
  competitions = [],
  children,
}: {
  id: SectionId;
  projects: PortfolioProject[];
  futureProject: FutureProject;
  competitions?: CompetitionRecognition[];
  children?: ReactNode;
}) {
  const section = titles[id];
  return (
    <section className={`portfolio-section frame section-${id}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="section-meta"><span>{section.number} / 05</span><span>Portfolio</span></div>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{section.name}<span className="heading-period">.</span></h2>
        <p>{section.intro}</p>
      </div>
      <div className={`project-grid project-grid-${id}`}>
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        <FutureCard project={futureProject} />
      </div>
      <CompetitionList items={competitions} />
      {children}
    </section>
  );
}

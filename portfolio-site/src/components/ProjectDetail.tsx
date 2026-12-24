import Link from "next/link";
import type { FutureProject, PortfolioProject } from "../lib/projects";
import ProjectGallery from "./ProjectGallery";
import ProjectWorkflow from "./ProjectWorkflow";

const sectionNames = {
  learn: "Learn",
  innovate: "Innovate",
  network: "Network",
  horizon: "Horizon",
};

export default function ProjectDetail({
  project,
  futureProject,
}: {
  project?: PortfolioProject;
  futureProject?: FutureProject;
}) {
  const item = project ?? futureProject;
  if (!item) return null;

  return (
    <main className={`project-detail-page${project && !project.gallery?.length && !project.video ? " project-detail-page--text-only" : ""}`}>
      <div className="project-detail-frame" style={project ? { viewTransitionName: `project-${project.slug}` } : undefined}>
        <Link className="project-detail-back" href={`/?chapter=${item.section}#chapter-index`}>← Back to {sectionNames[item.section]} cards</Link>
        <div className="project-detail-meta">
          <span>{project?.category ?? "Project page · In progress"}</span>
          <span>{sectionNames[item.section]}</span>
        </div>
        <header className="project-detail-heading">
          <p className="project-overline">{project?.role ?? "A new project will be added here"}</p>
          <h1>{project?.title ?? futureProject?.title}</h1>
          <p className="project-detail-summary">{item.summary}</p>
          {project?.outcome && <p className="project-detail-outcome">{project.outcome}</p>}
        </header>

        {project ? (
          <>
            {project.section === "innovate" && <ProjectWorkflow />}
            <div className="project-story-layout">
              {project.gallery?.length ? <div className="project-story-media"><ProjectGallery images={project.gallery} /></div> : null}
              {(project.challenge || project.contribution) && <div className="project-detail-copy">
                {project.challenge && <section><h2>Challenge</h2><p>{project.challenge}</p></section>}
                {project.contribution && <section><h2>My contribution</h2><p>{project.contribution}</p></section>}
              </div>}
            </div>

            {project.recognitions && project.recognitions.length > 0 && (
              <section className="project-detail-recognitions" aria-labelledby="project-recognitions-title">
                <h2 id="project-recognitions-title">Competitions &amp; recognition</h2>
                <ul>{project.recognitions.map((recognition) => <li key={recognition}>{recognition}</li>)}</ul>
              </section>
            )}

            {project.video && (
              <figure className="project-detail-video">
                <iframe src={`https://www.youtube-nocookie.com/embed/${project.video.id}?rel=0`} title={project.video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                <figcaption>{project.video.caption}</figcaption>
              </figure>
            )}

            {project.links && project.links.length > 0 && (
              <nav className="project-detail-links" aria-label="Project resources">
                {project.links.map((link) => <a href={link.href} key={link.href} target={link.href.startsWith("/") ? undefined : "_blank"} rel={link.href.startsWith("/") ? undefined : "noreferrer"}>{link.label} <span aria-hidden="true">↗</span></a>)}
              </nav>
            )}
          </>
        ) : (
          <section className="project-detail-placeholder">
            <span aria-hidden="true">{sectionNames[item.section]}</span>
            <p>This project page is ready for a future case study. More details and work samples will be added here.</p>
          </section>
        )}
      </div>
    </main>
  );
}

import Link from "next/link";
import Image from "next/image";
import { LearnBackLink, LearnLink } from "./LearnNavigation";
import type { LearnPage } from "./content";
import type { PortfolioProject } from "../../lib/projects";
import { getImageDimensions } from "../../lib/image-dimensions";

function MediaGallery({ media, label }: { media: NonNullable<PortfolioProject["gallery"]>; label: string }) {
  if (!media.length) return null;
  return <section className="learn-detail-gallery" aria-label={label}>{media.map((item) => (
    <figure key={item.src}>
      {item.src.endsWith(".pdf") ? <iframe src={`${item.src}#toolbar=0&navpanes=0`} title={item.alt} loading="lazy" /> : <a href={item.src} target="_blank" rel="noreferrer"><Image src={item.src} alt={item.alt} {...getImageDimensions(item.src)} sizes="(max-width: 42rem) 100vw, 50vw" loading="lazy" /></a>}
      <figcaption>{item.caption}</figcaption>
    </figure>
  ))}</section>;
}

function ProjectSections({ project, award }: { project: PortfolioProject; award: string }) {
  const images = (project.gallery ?? []).filter((item) => item.src !== project.cover?.src);
  return <>
    <section className="learn-detail-facts">
      {project.challenge && <div><h2>The brief</h2><p>{project.challenge}</p></div>}
      {project.contribution && <div><h2>My contribution</h2><p>{project.contribution}</p></div>}
    </section>
    <section className="learn-detail-outcome"><p className="learn-kicker">Recognition</p><h2>{award}</h2><p>{project.outcome}</p></section>
    <MediaGallery media={images} label="Project work and evidence" />
    {project.video && <figure className="learn-detail-video"><iframe src={`https://www.youtube-nocookie.com/embed/${project.video.id}?rel=0`} title={project.video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption>{project.video.caption}</figcaption></figure>}
    {project.links?.length ? <nav className="learn-detail-links" aria-label="Project resources">{project.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</nav> : null}
    <p className="learn-detail-placeholder">Detailed research notes and a personal reflection are not included in the available project materials yet.</p>
  </>;
}

function CreativeSections({ page }: { page: Extract<LearnPage, { kind: "creative" }> }) {
  return <>
    <div className="learn-detail-intro"><Image src={page.logo} alt="" {...getImageDimensions(page.logo)} sizes="3.4rem" loading="lazy" /><div><p className="learn-kicker">{page.discipline}</p><p>{page.intro}</p></div></div>
    {page.placeholder && <p className="learn-detail-placeholder">{page.placeholder}</p>}
    <MediaGallery media={page.gallery} label={`${page.title} selected work`} />
    {page.videos?.map((video) => <figure className="learn-detail-video" key={video.id}><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} title={video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption>{video.caption}</figcaption></figure>)}
    {page.note && <p className="learn-detail-footnote">{page.note}</p>}
    {page.links?.length ? <nav className="learn-detail-links" aria-label="Related prototypes and designs">{page.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</nav> : null}
  </>;
}

export default function LearnDetail({ page, project }: { page: LearnPage; project?: PortfolioProject }) {
  const title = page.kind === "achievement" ? project?.title : page.title;
  const next = page.nextSlug;
  return (
    <main className="learn-detail-page">
      <article className="learn-detail-frame">
        <LearnBackLink />
        <div className="learn-detail-meta"><span>02 / 05 · Learn</span><span>{page.kind === "achievement" ? page.client : page.discipline}</span></div>
        <header className="learn-detail-heading">
          <p className="learn-kicker">{page.kind === "achievement" ? page.award : page.title}</p>
          <h1>{title}</h1>
          {project?.summary && <p>{project.summary}</p>}
          {page.kind === "achievement" && project?.role && <p className="learn-detail-role">{project.role}</p>}
        </header>
        {page.kind === "achievement" && project ? <>
          {project.cover && <figure className="learn-detail-hero-image"><Image src={project.cover.src} alt={project.cover.alt} {...getImageDimensions(project.cover.src)} sizes="(max-width: 42rem) 100vw, 76rem" loading="eager" /><figcaption>{project.cover.caption}</figcaption></figure>}
          <ProjectSections project={project} award={page.award} />
        </> : page.kind === "creative" ? <CreativeSections page={page} /> : null}
        <nav className="learn-detail-next" aria-label="Learn project navigation">
          <span>Continue exploring</span>
          <LearnLink href={`/learn/${next}`}>Next project <span aria-hidden="true">↗</span></LearnLink>
        </nav>
        <Link className="learn-detail-home" href="/#learn">Return to the Learn chapter ↑</Link>
      </article>
    </main>
  );
}

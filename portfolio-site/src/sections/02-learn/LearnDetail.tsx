import Link from "next/link";
import Image from "next/image";
import { LearnBackLink, LearnLink } from "./LearnNavigation";
import LearnMediaGallery from "./LearnMediaGallery";
import type { LearnPage } from "./content";
import type { PortfolioProject } from "../../lib/projects";
import { getImageDimensions } from "../../lib/image-dimensions";

function ProjectSections({ project, award }: { project: PortfolioProject; award: string }) {
  const images = (project.gallery ?? []).filter((item) => item.src !== project.cover?.src);
  return <>
    <section className="learn-detail-facts">
      {project.challenge && <div><h2>The brief</h2><p>{project.challenge}</p></div>}
      {project.contribution && <div><h2>My contribution</h2><p>{project.contribution}</p></div>}
    </section>
    <section className="learn-detail-outcome"><p className="learn-kicker">Recognition</p><h2>{award}</h2><p>{project.outcome}</p></section>
    {project.video && <figure className="learn-detail-video"><iframe src={`https://www.youtube-nocookie.com/embed/${project.video.id}?rel=0`} title={project.video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption>{project.video.caption}</figcaption></figure>}
    <LearnMediaGallery media={images} label="Project work and evidence" />
    {project.links?.length ? <nav className="learn-detail-links" aria-label="Project resources">{project.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</nav> : null}
    <p className="learn-detail-placeholder">Detailed research notes and a personal reflection are not included in the available project materials yet.</p>
  </>;
}

function CreativeSections({ page }: { page: Extract<LearnPage, { kind: "creative" }> }) {
  return <>
    <div className="learn-detail-intro"><Image src={page.logo} alt="" {...getImageDimensions(page.logo)} sizes="3.4rem" loading="lazy" /><div><p className="learn-kicker">{page.discipline}</p><p>{page.intro}</p></div></div>
    {page.placeholder && <p className="learn-detail-placeholder">{page.placeholder}</p>}
    <LearnMediaGallery media={page.gallery} label={`${page.title} selected work`} />
    {page.videos?.map((video) => <figure className="learn-detail-video" key={video.id}><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} title={video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption>{video.caption}</figcaption></figure>)}
    {page.note && <p className="learn-detail-footnote">{page.note}</p>}
    {page.links?.length ? <nav className="learn-detail-links" aria-label="Related prototypes and designs">{page.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</nav> : null}
  </>;
}

function EducationSections({ page }: { page: Extract<LearnPage, { kind: "education" }> }) {
  return <div className="learn-detail-intro"><Image src={page.logo} alt="" {...getImageDimensions(page.logo)} sizes="6.5rem" /><div><p className="learn-kicker">{page.discipline}</p><p>{page.intro}</p></div></div>;
}

function CreativeSuiteSections({ page }: { page: Extract<LearnPage, { kind: "creative-suite" }> }) {
  return <div className="creative-suite-sections">{page.tools.map((tool, index) => <section className="creative-suite-tool" id={`tool-${tool.slug}`} key={tool.slug}>
    <aside className="creative-suite-certificate"><span>0{index + 1} / 04 · CERTIFICATE</span><Image src={tool.certificatePreviewImage ?? "/02-learn/certificates/figma-certificate.jpg"} alt={tool.certificatePreviewImageAlt ?? `${tool.title} certificate`} {...getImageDimensions(tool.certificatePreviewImage ?? "/02-learn/certificates/figma-certificate.jpg")} sizes="(max-width: 60rem) 100vw, 42vw" /></aside>
    <div className="creative-suite-work"><header><p className="learn-kicker">{tool.discipline}</p><h2>{tool.title}</h2></header><LearnMediaGallery media={tool.gallery} label={`${tool.title} selected work`} /><p className="creative-suite-description">{tool.intro}</p>{tool.links?.length ? <nav className="learn-detail-links" aria-label={`${tool.title} resources`}>{tool.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</nav> : null}{tool.videos?.map((video) => <figure className="learn-detail-video" key={video.id}><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} title={video.title} loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption>{video.caption}</figcaption></figure>)}</div>
  </section>)}</div>;
}

export default function LearnDetail({ page, project }: { page: LearnPage; project?: PortfolioProject }) {
  const title = page.kind === "achievement" ? project?.title : page.title;
  const next = page.nextSlug;
  return (
    <main className="learn-detail-page">
      <article className="learn-detail-frame">
        <LearnBackLink />
        <div className="learn-detail-meta"><span>02 / 05 · Learn</span><span>{page.kind === "achievement" ? `${page.client} · ${page.year}` : page.discipline}</span></div>
        <header className="learn-detail-heading">
          <p className="learn-kicker">{page.kind === "achievement" ? page.cardTitle : page.title}</p>
          <h1>{title}</h1>
          {project?.summary && <p>{project.summary}</p>}
          {page.kind === "achievement" && project?.role && <p className="learn-detail-role">{project.role}</p>}
        </header>
        {page.kind === "achievement" && project ? <>
          {project.cover && <figure className="learn-detail-hero-image"><Image src={project.cover.src} alt={project.cover.alt} {...getImageDimensions(project.cover.src)} sizes="(max-width: 42rem) 100vw, 76rem" loading="eager" /><figcaption>{project.cover.caption}</figcaption></figure>}
          <ProjectSections project={project} award={`${page.award} · ${page.year}`} />
        </> : page.kind === "creative" ? <CreativeSections page={page} /> : page.kind === "creative-suite" ? <CreativeSuiteSections page={page} /> : page.kind === "education" ? <EducationSections page={page} /> : null}
        <nav className="learn-detail-next" aria-label="Learn project navigation">
          <span>Continue exploring</span>
          <LearnLink href={`/learn/${next}`}>Next project <span aria-hidden="true">↗</span></LearnLink>
        </nav>
        <Link className="learn-detail-home" href="/?chapter=learn#chapter-index">Return to the Learn cards ↑</Link>
      </article>
    </main>
  );
}

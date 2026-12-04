import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "../../../components/ProjectDetail";
import { allProjectSlugs, futureProjects, projects } from "../../../lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const future = futureProjects.find((item) => item.slug === slug);
  const item = project ?? future;
  if (!item) return {};
  return {
    title: `${project?.title ?? future?.title} | Khanh Linh Nguyen`,
    description: item.summary,
    robots: project ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const futureProject = futureProjects.find((item) => item.slug === slug);
  if (!project && !futureProject) notFound();
  return <ProjectDetail project={project} futureProject={futureProject} />;
}

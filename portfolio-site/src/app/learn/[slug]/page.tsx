import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LearnDetail from "../../../sections/02-learn/LearnDetail";
import { getLearnPage, learnRouteSlugs } from "../../../sections/02-learn/content";
import { projects } from "../../../lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return learnRouteSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLearnPage(slug);
  if (!page) return { title: "Learn | Khanh Linh Nguyen" };
  const title = page.kind === "achievement" ? page.client : page.title;
  return { title: `${title} | Learn · Khanh Linh Nguyen` };
}

export default async function LearnPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLearnPage(slug);
  if (!page) notFound();
  const project = page.kind === "achievement" ? projects.find((item) => item.slug === page.projectSlug) : undefined;
  if (page.kind === "achievement" && !project) notFound();
  return <LearnDetail page={page} project={project} />;
}

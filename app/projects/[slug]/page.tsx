import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectData } from "@/data/ProjectData";
import { SiteConfig } from "@/config/siteConfig";
import ProjectDetailPage from "@/components/Page/ProjectPage/ProjectDetailPage";

export function generateStaticParams() {
  return projectData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectData.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | ${SiteConfig.city}`,
    description: project.description,
  };
}


export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projectData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) notFound();

  const project = projectData[projectIndex];
  const related = projectData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 4);

  return (
    <ProjectDetailPage
      project={project}
      projectNumber={projectIndex + 1}
      totalProjects={projectData.length}
      relatedProjects={related}
    />
  );
}
import type { Metadata } from "next";
import { initialProjects } from "@/data/mockData";
import { buildPageMetadata } from "@/lib/seo";
import ProjectDetailClient from "./ProjectDetailClient";

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  initialProjects.forEach((p) => {
    params.push({ id: p.id });
    if (p.slug && p.slug !== p.id) {
      params.push({ id: p.slug });
    }
  });
  return params;
}

export async function generateMetadata({
  params
}: {
  params: { id: string };
}): Promise<Metadata> {
  const project = initialProjects.find(
    (p) => p.id === params.id || p.slug === params.id
  );
  if (!project) {
    return buildPageMetadata({
      title: "Student Project Details",
      description: "Student-built AI, web, and prototype build from KRE8ECH.",
      path: `/projects/${params.id}`
    });
  }
  return buildPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.shortDescription,
    path: `/projects/${project.id}`,
    keywords: [project.category, ...project.technologies]
  });
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  return <ProjectDetailClient id={params.id} />;
}

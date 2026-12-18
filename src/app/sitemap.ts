import type { MetadataRoute } from "next";
import { initialHackathons, initialProjects } from "@/data/mockData";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: {
    path: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/builder-program", changeFrequency: "weekly", priority: 0.95 },
    { path: "/register", changeFrequency: "weekly", priority: 0.95 },
    { path: "/register/hackready", changeFrequency: "weekly", priority: 0.95 },
    { path: "/hackathons", changeFrequency: "weekly", priority: 0.9 },
    { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
    { path: "/codelab", changeFrequency: "weekly", priority: 0.9 },
    { path: "/codelab/c", changeFrequency: "weekly", priority: 0.85 },
    { path: "/codelab/python", changeFrequency: "weekly", priority: 0.85 },
    { path: "/codelab/cpp", changeFrequency: "weekly", priority: 0.85 },
    { path: "/codelab/html", changeFrequency: "weekly", priority: 0.8 },
    { path: "/codelab/css", changeFrequency: "weekly", priority: 0.8 },
    { path: "/codelab/college", changeFrequency: "weekly", priority: 0.8 },
    { path: "/experience", changeFrequency: "monthly", priority: 0.85 },
    { path: "/problem-statements", changeFrequency: "weekly", priority: 0.85 },
    { path: "/achievements", changeFrequency: "monthly", priority: 0.85 },
    { path: "/verify-certificate", changeFrequency: "weekly", priority: 0.85 },
    { path: "/mission", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/privacy-policy", changeFrequency: "monthly", priority: 0.4 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
    { path: "/refund-policy", changeFrequency: "monthly", priority: 0.4 }
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const projectEntries: MetadataRoute.Sitemap = initialProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7
  }));

  const hackathonEntries: MetadataRoute.Sitemap = initialHackathons.map((hack) => ({
    url: `${SITE_URL}/hackathons/${hack.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8
  }));

  return [...staticEntries, ...projectEntries, ...hackathonEntries];
}

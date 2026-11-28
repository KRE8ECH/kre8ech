import type { Metadata } from "next";
import { initialHackathons } from "@/data/mockData";
import { buildPageMetadata } from "@/lib/seo";
import HackathonDetailClient from "./HackathonDetailClient";

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  initialHackathons.forEach((h) => {
    params.push({ id: h.id });
    if (h.slug && h.slug !== h.id) {
      params.push({ id: h.slug });
    }
  });
  return params;
}

export async function generateMetadata({
  params
}: {
  params: { id: string };
}): Promise<Metadata> {
  const hack = initialHackathons.find(
    (h) => h.id === params.id || h.slug === params.id
  );
  if (!hack) {
    return buildPageMetadata({
      title: "Hackathon Details",
      description: "Explore schedule, tracks, and registration for KRE8ECH student hackathons.",
      path: `/hackathons/${params.id}`
    });
  }
  return buildPageMetadata({
    title: `${hack.title} (${hack.status})`,
    description: hack.description,
    path: `/hackathons/${hack.id}`,
    keywords: [hack.title, ...hack.tracks]
  });
}

export default function HackathonDetailPage({ params }: { params: { id: string } }) {
  return <HackathonDetailClient id={params.id} />;
}

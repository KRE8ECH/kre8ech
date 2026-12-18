import type { Metadata } from "next";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL
} from "@/lib/siteConfig";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
  absoluteTitle?: boolean;
}

/**
 * Generates consistent canonical URLs, OpenGraph, Twitter, and robots metadata
 * anchored to https://kre8ech.online across all App Router pages.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  ogImage = DEFAULT_OG_IMAGE,
  absoluteTitle = false
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [
      "KRE8ECH",
      "KRE8ECH Online",
      "Student Coding India",
      "AI for Students",
      "Student Hackathon",
      "Four-Week Builder Program",
      "Hackready Workshop",
      ...keywords
    ],
    alternates: {
      canonical: normalizedPath
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: fullUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: `${SITE_NAME} — ${title}`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        }
  };
}

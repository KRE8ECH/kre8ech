import React from "react";
import {
  DEFAULT_DESCRIPTION,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE,
  SITE_NAME,
  SITE_URL
} from "@/lib/siteConfig";

/**
 * Emits Schema.org JSON-LD graph for Google Search Rich Results:
 * EducationalOrganization, WebSite, and flagship Course metadata.
 */
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "KRE8ECH — LEARN • BUILD • INNOVATE",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/kre8ech-logo-full.png`
        },
        description:
          "KRE8ECH is a student-focused technology and innovation initiative founded by Kartik Goyal and based in Gurugram, Haryana, India. It aims to empower school students through AI awareness, emerging technology education, problem-solving, hackathon exposure and practical project-building experiences.",
        email: OFFICIAL_EMAIL,
        telephone: OFFICIAL_PHONE,
        founder: {
          "@type": "Person",
          name: "Kartik Goyal"
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN"
        },
        areaServed: "IN"
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
          "@id": `${SITE_URL}/#organization`
        },
        inLanguage: "en-IN"
      },
      {
        "@type": "Course",
        name: "Four-Week Builder Program",
        description:
          "12-day guided coding, AI agents, UI prototyping, and offline hackathon cohort designed for school students Class 9 onwards.",
        provider: {
          "@id": `${SITE_URL}/#organization`
        },
        educationalLevel: "Class 9 onwards",
        timeRequired: "P4W",
        inLanguage: "en",
        url: `${SITE_URL}/builder-program`
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

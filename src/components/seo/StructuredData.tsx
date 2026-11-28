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
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/kre8ech-logo-full.png`
        },
        description: DEFAULT_DESCRIPTION,
        email: OFFICIAL_EMAIL,
        telephone: OFFICIAL_PHONE,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Delhi NCR",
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

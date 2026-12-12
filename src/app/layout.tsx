import React, { Suspense } from "react";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { MotionFeedbackProvider } from "@/components/ui/MotionFeedbackProvider";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import StructuredData from "@/components/seo/StructuredData";
import { getGaMeasurementId } from "@/lib/analytics";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL
} from "@/lib/siteConfig";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6C900",
  interactiveWidget: "resizes-content" as const,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "KRE8ECH",
    "kre8ech.online",
    "Student Technology India",
    "Four-Week Builder Program",
    "Hackready Workshop",
    "School Hackathon",
    "Learn Coding & AI Class 9",
    "AI for School Students",
    "Student Innovation & Prototyping",
  ],
  authors: [{ name: "KRE8ECH Team", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "KRE8ECH — Learn • Build • Innovate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/kre8ech-logo-mark.png",
    apple: "/images/kre8ech-logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaMeasurementId = getGaMeasurementId();

  return (
    <html lang="en">
      {gaMeasurementId && (
        <head>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', '${gaMeasurementId}', { send_page_view: false });
              `,
            }}
          />
        </head>
      )}
      <body className="min-h-screen flex flex-col bg-white text-[#202124] font-sans antialiased selection:bg-[#F6C900] selection:text-[#202124]">
        <StructuredData />
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
        <MotionFeedbackProvider />
      </body>
    </html>
  );
}

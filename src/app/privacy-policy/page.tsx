import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { OFFICIAL_EMAIL, OFFICIAL_PHONE, SITE_NAME, SITE_URL } from "@/lib/siteConfig";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How KRE8ECH collects, uses, and safeguards student registration, enquiry, Google Sign-In, and analytics data on kre8ech.online.",
  path: "/privacy-policy",
  keywords: ["KRE8ECH Privacy Policy", "Student Data Privacy"]
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-24">
      <section className="bg-gradient-to-b from-[#FFFDF9] via-white to-white py-14 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/50 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#202124] tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Effective Date: November 29, 2026 • Applies to {SITE_URL}
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8 text-sm text-gray-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">1. Who We Are</h2>
          <p>
            {SITE_NAME} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the student technology learning, workshop, and hackathon platform at{" "}
            <a href={SITE_URL} className="font-bold text-[#202124] underline">
              {SITE_URL}
            </a>
            . We respect the privacy of students, parents, educators, and institutional partners.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">2. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Registration &amp; Workshop Details:</strong> Name, email address, phone/WhatsApp number, school or college name, class/semester/branch, roll number (when registering for college tracks such as Hackready Workshop), city, and technology interests submitted via our forms.
            </li>
            <li>
              <strong>Google Sign-In (Optional):</strong> When you choose &quot;Continue with Google&quot;, we receive only your basic profile name, verified email address, and profile avatar from Google Identity Services to pre-fill registration or sign into the Student Dashboard.
            </li>
            <li>
              <strong>Contact Enquiries:</strong> Name, email, institution name, and message submitted on our Contact page.
            </li>
            <li>
              <strong>Usage Analytics:</strong> Aggregated page visits and anonymous interaction metrics via Google Analytics 4 (GA4) to improve course pages and user experience.
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">3. How We Use Information</h2>
          <p>
            Submitted student details are logged securely in our cohort records (Google Sheets &amp; session storage) solely to confirm seats, share class/hackathon schedules via email or WhatsApp, organize student teams, and issue completion or winner certificates. We never sell or rent student contact details to third-party advertisers.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">4. Payment Processing Security</h2>
          <p>
            When paid program fees are enabled, payments are processed exclusively through authorized payment providers or official UPI merchant channels. {SITE_NAME} does not store raw debit/credit card numbers, CVVs, or UPI PINs on our website servers.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">5. Data Deletion &amp; Parental Inquiries</h2>
          <p>
            Students, parents, or guardians may request correction or deletion of any stored registration record at any time by emailing{" "}
            <a href={`mailto:${OFFICIAL_EMAIL}`} className="font-bold text-[#202124] underline">
              {OFFICIAL_EMAIL}
            </a>{" "}
            or contacting{" "}
            <a href="tel:+919875721958" className="font-bold text-[#202124] underline">
              {OFFICIAL_PHONE}
            </a>
            .
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/terms" className="text-[#202124] hover:underline">
            Terms &amp; Conditions →
          </Link>
          <Link href="/refund-policy" className="text-[#202124] hover:underline">
            Cancellation &amp; Refund Policy →
          </Link>
        </div>
      </section>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { OFFICIAL_EMAIL, OFFICIAL_PHONE, SITE_NAME, SITE_URL } from "@/lib/siteConfig";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing student enrollment, Builder Program cohorts, workshops, intellectual property, and conduct at KRE8ECH.",
  path: "/terms",
  keywords: ["KRE8ECH Terms and Conditions", "Builder Program Terms"]
});

export default function TermsPage() {
  return (
    <div className="pb-24">
      <section className="bg-gradient-to-b from-[#FFFDF9] via-white to-white py-14 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/50 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 text-amber-600" />
            <span>Program Governance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#202124] tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Last Updated: November 29, 2026 • {SITE_NAME} ({SITE_URL})
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8 text-sm text-gray-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">1. Acceptance of Terms</h2>
          <p>
            By accessing{" "}
            <a href={SITE_URL} className="font-bold text-[#202124] underline">
              {SITE_URL}
            </a>{" "}
            or registering for the Four-Week Builder Program, Hackready Workshop, or any KRE8ECH hackathon, you (and your parent/guardian if under 18) agree to follow these Terms &amp; Conditions.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">2. Eligibility &amp; Enrollment</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Four-Week Builder Program:</strong> Open to school students from Class 9 onwards and aspiring young builders across India.
            </li>
            <li>
              <strong>Hackready Workshop &amp; College Sprints:</strong> Open to college/university learners submitting accurate academic details (name, roll number, branch, semester).
            </li>
            <li>
              Applicants must provide accurate contact information so mentors can deliver session links, updates, and certificates.
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">3. Student Code of Conduct</h2>
          <p>
            Participants agree to maintain a collaborative, respectful environment during live online cohorts, doubt sessions, and offline hackathon events. Harassment, plagiarism of another team&apos;s project without attribution, or disruptive behavior may result in removal from the cohort.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">4. Intellectual Property</h2>
          <p>
            Students retain full ownership of original code, Figma prototypes, and hackathon projects they create during KRE8ECH cohorts. Unless requested otherwise, KRE8ECH may showcase public project summaries, team photos, and winners on our showcase pages to inspire future builders. Curriculum slides and KRE8ECH brand assets remain property of {SITE_NAME}.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">5. Schedule Adjustments &amp; Contact</h2>
          <p>
            KRE8ECH reserves the right to refine daily lesson topics or reschedule sessions due to holidays or mentor availability, with advance notice to enrolled participants. Questions can be sent to{" "}
            <a href={`mailto:${OFFICIAL_EMAIL}`} className="font-bold text-[#202124] underline">
              {OFFICIAL_EMAIL}
            </a>{" "}
            or{" "}
            <a href="tel:+919875721958" className="font-bold text-[#202124] underline">
              {OFFICIAL_PHONE}
            </a>
            .
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/privacy-policy" className="text-[#202124] hover:underline">
            Privacy Policy →
          </Link>
          <Link href="/refund-policy" className="text-[#202124] hover:underline">
            Cancellation &amp; Refund Policy →
          </Link>
        </div>
      </section>
    </div>
  );
}

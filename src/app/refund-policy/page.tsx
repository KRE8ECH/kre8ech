import React from "react";
import Link from "next/link";
import { RefreshCcw } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { OFFICIAL_EMAIL, OFFICIAL_PHONE, SITE_NAME, SITE_URL } from "@/lib/siteConfig";

export const metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy",
  description:
    "Transparent fee cancellation, batch transfer, and refund policy for KRE8ECH Builder Program cohorts and paid workshops.",
  path: "/refund-policy",
  keywords: ["KRE8ECH Refund Policy", "Workshop Cancellation Policy"]
});

export default function RefundPolicyPage() {
  return (
    <div className="pb-24">
      <section className="bg-gradient-to-b from-[#FFFDF9] via-white to-white py-14 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/50 text-xs font-bold uppercase tracking-wider">
            <RefreshCcw className="w-3.5 h-3.5 text-amber-600" />
            <span>Student Assurance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#202124] tracking-tight">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Effective Date: November 29, 2026 • {SITE_NAME} ({SITE_URL})
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8 text-sm text-gray-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">1. Free Registrations vs. Paid Cohorts</h2>
          <p>
            Free interest registrations, community workshops, and school outreach events carry zero fee and can be cancelled anytime without charge. Where a paid registration or cohort seat fee applies (displayed clearly in INR ₹ before checkout), the terms below govern cancellations and refunds.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">2. Cancellation Before Cohort Start</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>At least 48 hours before cohort/workshop start:</strong> Eligible for a 100% refund of the registration fee paid, or a free transfer to the next upcoming batch.
            </li>
            <li>
              <strong>Within 48 hours of start or after Day 1 begins:</strong> Refunds are generally unavailable once live mentoring seats and kit allocations are locked; however, genuine medical or academic exam emergencies may request a one-time batch reschedule.
            </li>
            <li>
              <strong>Duplicate or Failed Transactions:</strong> Any accidental double payment or debited transaction not confirmed for a seat will be refunded in full once verified against payment reference records.
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">3. Processing Timeline</h2>
          <p>
            Approved refunds are initiated within <strong>2 business days</strong> and credited back to the original payment method (UPI, bank account, or card) within <strong>5–7 business days</strong>, depending on the issuing bank or payment network.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#202124]">4. How to Request a Cancellation or Batch Transfer</h2>
          <p>
            Email{" "}
            <a href={`mailto:${OFFICIAL_EMAIL}`} className="font-bold text-[#202124] underline">
              {OFFICIAL_EMAIL}
            </a>{" "}
            with the student&apos;s full name, registered email/phone number, and payment transaction ID (or message{" "}
            <a href="tel:+919875721958" className="font-bold text-[#202124] underline">
              {OFFICIAL_PHONE}
            </a>{" "}
            on WhatsApp).
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/privacy-policy" className="text-[#202124] hover:underline">
            Privacy Policy →
          </Link>
          <Link href="/terms" className="text-[#202124] hover:underline">
            Terms &amp; Conditions →
          </Link>
        </div>
      </section>
    </div>
  );
}

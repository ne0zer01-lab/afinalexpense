import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and data handling practices.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="inline-block rounded border border-[#B8923A] bg-[#E8EEF5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F3A5F]">
          TEMPLATE — NEEDS ATTORNEY REVIEW
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F3A5F]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-[#4A5560]">
          Effective Date: Placeholder — Review with legal counsel before launch.
        </p>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#4A5560]">
          <p>
            {site.agencyName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects
            your privacy. This template explains what information we collect when you request a
            life insurance quote, download a guide, or contact our office.
          </p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">1. Information We Collect</h2>
          <p>
            When you submit our quote wizard, guide form, or contact form, we collect your name,
            contact details (phone/email), ZIP code, and general rating tiers (such as age range and
            coverage amount). We do not collect Social Security Numbers on this website.
          </p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">2. How We Use Information</h2>
          <p>
            We use your submitted information solely to prepare life insurance comparisons, deliver
            requested educational guides, and communicate with you at your request. We do not sell
            your personal information to third-party lead aggregators.
          </p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">3. Analytics &amp; Cookies</h2>
          <p>
            Optional analytics tracking loads only after you grant consent via our cookie banner.
            Essential session storage may be used to preserve your multi-step quote form progress.
          </p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">4. Contact</h2>
          <p>
            Questions about this policy can be directed to {site.agencyName}, {site.address.line1},{" "}
            {site.address.line2}, {site.address.city}, {site.address.state} {site.address.zip}, or{" "}
            {site.phone}.
          </p>
        </div>
      </div>
    </div>
  );
}

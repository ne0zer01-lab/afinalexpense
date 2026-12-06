import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Website Terms of Use.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="inline-block rounded border border-[#B8923A] bg-[#E8EEF5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F3A5F]">
          TEMPLATE — NEEDS ATTORNEY REVIEW
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F3A5F]">Terms of Use</h1>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#4A5560]">
          <p>
            By accessing this website operated by {site.agencyName}, you agree to these Terms of
            Use. This site is intended for adults age 18 and older residing in states where we are
            licensed ({site.licensedStates.join(", ")}).
          </p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
            No Online Binding of Coverage
          </h2>
          <p className="font-semibold text-[#1F3A5F]">{site.disclosures.cannotBind}</p>
          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
            Educational Content Only
          </h2>
          <p>
            Articles, calculators, and illustrative rate examples on this site are provided for
            general educational purposes and do not constitute legal, tax, or binding underwriting
            offers.
          </p>
        </div>
      </div>
    </div>
  );
}

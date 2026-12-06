import Image from "next/image";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { GuideForm } from "@/components/GuideForm";

export const metadata: Metadata = {
  title: "Free Life Insurance Buyer's Guide (PDF)",
  description:
    "Download our plain-language Life Insurance Buyer's Guide covering Term, Whole, Universal, Final Expense, and underwriting tips.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
              Free Educational Resource
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
              The Plain-Language Life Insurance Buyer&apos;s Guide
            </h1>
            <p className="mt-3 text-base text-[#4A5560]">
              Researching on your own before talking to an advisor? This short PDF breaks down
              everything you need to know without sales jargon.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-[#4A5560]">
              {[
                "Term vs. Whole vs. Universal vs. Final Expense compared simply",
                "How to estimate how much coverage your family actually needs",
                "Level vs. 2-year graded final expense plans (and how to avoid waiting periods)",
                "7 questions to ask any agent before you apply",
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 max-w-[260px]">
              <Image
                src="/images/guide-cover-placeholder.svg"
                alt="PLACEHOLDER: Cover image for the Life Insurance Buyer's Guide PDF"
                width={260}
                height={332}
                className="rounded-xl shadow-md"
              />
            </div>
          </div>

          <GuideForm site={site} />
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { getAllArticles, getSiteConfig } from "@/lib/content";
import { ResearchHubClient } from "@/components/ResearchHubClient";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Life Insurance Research & Plain-Language Guides",
  description:
    "Unbiased, plain-language articles on term vs. whole life, underwriting, medical exams, final expense, and comparing carriers.",
  alternates: { canonical: "/research" },
};

export default function ResearchHubPage() {
  const articles = getAllArticles();
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
              Education Center
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
              Life Insurance Research Hub
            </h1>
            <p className="mt-2 text-base text-[#4A5560]">
              Plain-English answers on how policies work, what affects rates, and how to compare
              carriers.
            </p>
          </div>
          <Link
            href="/tools/coverage-calculator"
            className="btn-secondary inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
          >
            <Calculator className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Coverage Calculator
          </Link>
        </div>

        <ResearchHubClient articles={articles} />

        <div className="mt-14">
          <CtaBand
            headline="Have a specific health or coverage question?"
            subtext="Speak directly with a licensed advisor or start a quick quote comparison."
            phone={site.phone}
            phoneHref={site.phoneHref}
            location="research_hub"
          />
        </div>
      </div>
    </div>
  );
}

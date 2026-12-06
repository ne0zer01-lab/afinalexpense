import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Compare Term vs. Whole vs. Universal Life Insurance",
  description:
    "Side-by-side comparison of Term, Whole, and Universal life insurance: length of coverage, cost, cash value, and best use cases.",
  alternates: { canonical: "/tools/compare" },
};

const COMPARISON_ROWS = [
  {
    feature: "How long coverage lasts",
    term: "Set period (10, 15, 20, or 30 years)",
    whole: "Entire lifetime (as long as premiums are paid)",
    universal: "Entire lifetime (or to a target age like 100/121)",
  },
  {
    feature: "Relative monthly cost",
    term: "Lowest cost per $1,000 of coverage",
    whole: "Highest cost; fixed for life",
    universal: "Moderate to high; flexible structure",
  },
  {
    feature: "Builds cash value?",
    term: "No",
    whole: "Yes — guaranteed, predictable growth",
    universal: "Yes — interest- or index-linked (varies by policy)",
  },
  {
    feature: "Premium flexibility",
    term: "Fixed during level term",
    whole: "Fixed for life",
    universal: "Flexible within policy limits",
  },
  {
    feature: "Typical medical underwriting",
    term: "No-exam accelerated or paramedical exam",
    whole: "Paramedical exam or simplified issue (for final expense)",
    universal: "Full underwriting or accelerated review",
  },
  {
    feature: "Best fit for",
    term: "Income replacement, mortgage, raising kids",
    whole: "Final expenses, lifelong coverage, estate certainty",
    universal: "Permanent protection at lower cost than whole life (GUL)",
  },
];

export default function ComparePage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Comparison Tool
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Term vs. Whole vs. Universal Life Insurance
          </h1>
          <p className="mt-3 text-base text-[#4A5560]">
            Compare how the three main life insurance structures work side by side. Looking for
            smaller burial/cremation coverage? See{" "}
            <Link href="/life-insurance/final-expense" className="font-semibold text-[#1F3A5F] underline">
              Final Expense Insurance
            </Link>
            .
          </p>
        </div>

        {/* Desktop Table */}
        <div className="mt-10 hidden overflow-hidden rounded-xl border border-[#DCE3EC] bg-white shadow-sm md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#1F3A5F] text-white">
                <th className="p-4 font-heading text-base font-bold">Feature</th>
                <th className="p-4 font-heading text-base font-bold">Term Life</th>
                <th className="p-4 font-heading text-base font-bold">Whole Life</th>
                <th className="p-4 font-heading text-base font-bold">Universal Life</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3EC]">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 1 ? "bg-[#F3F5F7]" : "bg-white"}>
                  <th scope="row" className="p-4 font-semibold text-[#1F3A5F]">
                    {row.feature}
                  </th>
                  <td className="p-4 text-[#4A5560]">{row.term}</td>
                  <td className="p-4 text-[#4A5560]">{row.whole}</td>
                  <td className="p-4 text-[#4A5560]">{row.universal}</td>
                </tr>
              ))}
              <tr className="bg-[#E8EEF5]">
                <th scope="row" className="p-4 font-semibold text-[#1F3A5F]">
                  Next step
                </th>
                <td className="p-4">
                  <Link
                    href="/get-a-quote?type=term"
                    className="inline-flex items-center gap-1 font-semibold text-[#1F3A5F] hover:underline"
                  >
                    Quote Term <ArrowRight className="h-3.5 w-3.5 text-[#B8923A]" />
                  </Link>
                </td>
                <td className="p-4">
                  <Link
                    href="/get-a-quote?type=whole"
                    className="inline-flex items-center gap-1 font-semibold text-[#1F3A5F] hover:underline"
                  >
                    Quote Whole <ArrowRight className="h-3.5 w-3.5 text-[#B8923A]" />
                  </Link>
                </td>
                <td className="p-4">
                  <Link
                    href="/get-a-quote?type=universal"
                    className="inline-flex items-center gap-1 font-semibold text-[#1F3A5F] hover:underline"
                  >
                    Quote Universal <ArrowRight className="h-3.5 w-3.5 text-[#B8923A]" />
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="mt-8 space-y-6 md:hidden">
          {[
            { name: "Term Life", key: "term" as const, slug: "term" },
            { name: "Whole Life", key: "whole" as const, slug: "whole" },
            { name: "Universal Life", key: "universal" as const, slug: "universal" },
          ].map((col) => (
            <div key={col.slug} className="rounded-xl border border-[#DCE3EC] bg-white p-5 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">{col.name}</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.feature} className="border-t border-[#F3F5F7] pt-2">
                    <dt className="font-semibold text-[#1F3A5F]">{row.feature}</dt>
                    <dd className="mt-0.5 text-[#4A5560]">{row[col.key]}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`/get-a-quote?type=${col.slug}`}
                className="btn-primary mt-5 block rounded-lg py-2.5 text-center text-sm font-semibold"
              >
                Start {col.name} Quote
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <CtaBand
            headline="Want a personalized side-by-side comparison?"
            subtext="Tell us your goals and we'll compare multiple carriers for your situation."
            phone={site.phone}
            phoneHref={site.phoneHref}
            location="compare_page"
          />
        </div>
      </div>
    </div>
  );
}

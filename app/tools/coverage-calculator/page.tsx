import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";
import { CoverageCalculator } from "@/components/CoverageCalculator";

export const metadata: Metadata = {
  title: "Life Insurance Coverage Calculator",
  description:
    "Estimate how much life insurance your family needs based on income replacement, mortgage, debts, and education goals.",
  alternates: { canonical: "/tools/coverage-calculator" },
};

export default function CoverageCalculatorPage() {
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Interactive Planning Tool
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            How Much Life Insurance Do I Need?
          </h1>
          <p className="mt-2 text-base text-[#4A5560]">
            Adjust the fields below to calculate a realistic coverage range for your household.
          </p>
        </div>

        <CoverageCalculator site={site} />
      </div>
    </div>
  );
}

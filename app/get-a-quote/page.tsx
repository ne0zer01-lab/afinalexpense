import { Suspense } from "react";
import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";
import { QuoteWizard } from "@/components/QuoteWizard";

export function generateMetadata(): Metadata {
  const site = getSiteConfig();
  return {
    title: "Get a Free Life Insurance Quote",
    description: `Start your personalized life insurance quote comparison with ${site.agencyName} in ${site.city}, ${site.stateAbbr}. Takes less than 2 minutes.`,
    alternates: { canonical: "/get-a-quote" },
  };
}

export default function GetAQuotePage() {
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Free Multi-Carrier Comparison
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Get Your Personalized Life Insurance Quote
          </h1>
          <p className="mt-2 text-base text-[#4A5560]">
            Answer four short steps—no account required and no obligation.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-xl border border-[#DCE3EC] bg-white p-8 text-sm text-[#4A5560]">
              Loading quote wizard...
            </div>
          }
        >
          <QuoteWizard site={site} />
        </Suspense>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { getProducts, getSiteConfig } from "@/lib/content";
import { ProductCard } from "@/components/ProductCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Life Insurance Types Explained",
  description:
    "Explore Term, Whole, Universal, Final Expense, and Guaranteed Issue life insurance in plain language.",
  alternates: { canonical: "/life-insurance" },
};

export default function LifeInsuranceHubPage() {
  const site = getSiteConfig();
  const products = getProducts();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Coverage Guide
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Types of Life Insurance Explained Clearly
          </h1>
          <p className="mt-3 text-base text-[#4A5560]">
            Every policy type solves a different problem. Pick a category below to see who it fits,
            pros and cons, and illustrative cost ranges—or{" "}
            <Link href="/tools/compare" className="font-semibold text-[#1F3A5F] underline">
              compare them side by side
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-14">
          <CtaBand
            headline="Not sure which type fits your budget?"
            subtext="Answer 4 short questions or speak directly with our Midland office."
            phone={site.phone}
            phoneHref={site.phoneHref}
            location="life_insurance_hub"
          />
        </div>
      </div>
    </div>
  );
}

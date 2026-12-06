import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Star } from "lucide-react";
import { getReviewSummary, getReviews, getSiteConfig } from "@/lib/content";
import { ReviewCard } from "@/components/ReviewCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Client Reviews",
  description: "Read local client experiences and feedback on working with our independent life insurance advisors.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const site = getSiteConfig();
  const reviews = getReviews();
  const summary = getReviewSummary();

  // Compliance guardrail (Section 10): Add AggregateRating schema ONLY when real reviews exist
  const aggregateSchema = summary.hasRealReviews
    ? {
        "@context": "https://schema.org",
        "@type": "InsuranceAgency",
        name: site.agencyName,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: summary.average,
          reviewCount: summary.count,
        },
      }
    : null;

  return (
    <>
      {aggregateSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateSchema) }}
        />
      )}

      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DCE3EC] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                Client Feedback
              </p>
              <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
                Client Reviews
              </h1>
              {summary.count > 0 ? (
                <div className="mt-3 flex items-center gap-2 text-sm text-[#4A5560]">
                  <Star className="h-5 w-5 fill-[#B8923A] text-[#B8923A]" aria-hidden="true" />
                  <span className="font-bold text-[#1F3A5F]">{summary.average} / 5.0</span>
                  <span>
                    based on {summary.count}{" "}
                    {summary.hasRealReviews ? "verified reviews" : "sample reviews (dev mode)"}
                  </span>
                </div>
              ) : (
                <p className="mt-2 text-sm text-[#4A5560]">
                  Client reviews will appear here once published.
                </p>
              )}
            </div>

            {/* Commented out until real Google/Facebook review URL is added
            <a
              href="#leave-a-review"
              className="btn-secondary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
            >
              Leave a Review (Placeholder Link)
              <ExternalLink className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            </a>
            */}
          </div>

          {reviews.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[#DCE3EC] bg-[#F3F5F7] p-8 text-center">
              <p className="text-base text-[#4A5560]">
                Sample reviews are hidden (`SHOW_SAMPLE_CONTENT=false`). Add verified client reviews
                in <code>/content/reviews.json</code> to display them here.
              </p>
            </div>
          )}

          <div className="mt-14">
            <CtaBand
              headline="Experience clear, no-pressure guidance for yourself"
              subtext="Compare multiple life insurance carriers with a licensed advisor."
              phone={site.phone}
              phoneHref={site.phoneHref}
              location="reviews_page"
            />
          </div>
        </div>
      </div>
    </>
  );
}

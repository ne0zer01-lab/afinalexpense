import type { Metadata } from "next";
import { getFaqs, getSiteConfig } from "@/lib/content";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Plain-language answers to common questions about term life, final expense, medical exams, and working with an independent broker.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqs = getFaqs();
  const site = getSiteConfig();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-[#F3F5F7] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Answers
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-base text-[#4A5560]">
            Clear, honest answers before you request a quote or speak with an advisor.
          </p>

          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>

          <div className="mt-12">
            <CtaBand
              headline="Still have a question?"
              subtext="Call our office or start a quick quote request and we'll walk through it together."
              phone={site.phone}
              phoneHref={site.phoneHref}
              location="faq_page"
            />
          </div>
        </div>
      </div>
    </>
  );
}

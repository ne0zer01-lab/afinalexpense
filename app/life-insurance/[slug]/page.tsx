import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertCircle, ArrowRight, Check, X } from "lucide-react";
import { getAllArticles, getProductBySlug, getProducts, getSiteConfig } from "@/lib/content";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Policy Not Found" };
  return {
    title: product.name,
    description: product.oneLiner,
    alternates: { canonical: `/life-insurance/${product.slug}` },
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-16 text-sm text-[#4A5560]">Loading policy details...</div>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const site = getSiteConfig();
  const allArticles = getAllArticles();
  const relatedArticles = allArticles.filter((a) => product.relatedArticleSlugs.includes(a.slug));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#4A5560]">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/life-insurance" className="hover:underline">
              Life Insurance
            </Link>{" "}
            / <span className="font-semibold text-[#1F3A5F]">{product.shortName}</span>
          </nav>

          <h1 className="font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-[#4A5560]">{product.oneLiner}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/get-a-quote?type=${encodeURIComponent(product.slug)}`}
              className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
            >
              Start My {product.shortName} Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools/compare"
              className="btn-secondary rounded-lg px-5 py-3 text-sm font-semibold"
            >
              Compare All Types
            </Link>
          </div>

          {/* Plain-Language Definition */}
          <section className="mt-10 rounded-xl bg-[#E8EEF5] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
              What is {product.shortName} in plain language?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5560]">
              {product.plainDefinition}
            </p>
          </section>

          {/* Who it's for */}
          <section className="mt-10">
            <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">Who it&apos;s for</h2>
            <ul className="mt-4 space-y-2.5">
              {product.whoItsFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base text-[#4A5560]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Pros & Cons Table */}
          <section className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#DCE3EC] bg-white p-6">
              <h3 className="font-heading text-xl font-bold text-[#1F3A5F]">Pros</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4A5560]">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#DCE3EC] bg-[#F3F5F7] p-6">
              <h3 className="font-heading text-xl font-bold text-[#1F3A5F]">Trade-offs</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4A5560]">
                {product.cons.map((con) => (
                  <li key={con} className="flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#1F3A5F]" aria-hidden="true" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Illustrative Cost Ranges */}
          <section className="mt-10 rounded-xl border border-[#DCE3EC] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
              Typical Cost Ranges (Illustrative)
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#4A5560]">
              <AlertCircle className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              {product.illustrativeCost.label}
            </p>
            <div className="mt-4 divide-y divide-[#F3F5F7]">
              {product.illustrativeCost.examples.map((ex) => (
                <div
                  key={ex.profile}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                >
                  <span className="text-sm text-[#4A5560]">{ex.profile}</span>
                  <span className="text-sm font-semibold text-[#1F3A5F]">{ex.range}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Product FAQs */}
          <section className="mt-10">
            <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
              Common {product.shortName} Questions
            </h2>
            <div className="mt-4 space-y-4">
              {product.faqs.map((faq) => (
                <div key={faq.q} className="rounded-xl border border-[#DCE3EC] bg-white p-5">
                  <h3 className="font-heading text-lg font-bold text-[#1F3A5F]">{faq.q}</h3>
                  <p className="mt-2 text-sm text-[#4A5560]">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Research */}
          {relatedArticles.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
                Related Research Articles
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/research/${art.slug}`}
                    className="rounded-xl border border-[#DCE3EC] bg-white p-5 hover:bg-[#F3F5F7]"
                  >
                    <span className="text-xs font-semibold text-[#B8923A]">{art.topic}</span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#1F3A5F]">
                      {art.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12">
            <CtaBand
              headline={`Compare ${product.shortName} options across ${site.carriersCount}+ carriers`}
              subtext="Get personalized numbers in minutes—no pressure and no SSN required online."
              buttonHref={`/get-a-quote?type=${encodeURIComponent(product.slug)}`}
              phone={site.phone}
              phoneHref={site.phoneHref}
              location={`product_page_${product.slug}`}
            />
          </div>
        </div>
      </div>
    </>
  );
}

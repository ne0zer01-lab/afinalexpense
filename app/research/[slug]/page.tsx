import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAdvisorConfig, getAllArticles, getArticleBySlug, getSiteConfig } from "@/lib/content";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/research/${article.slug}` },
  };
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-16 text-sm text-[#4A5560]">Loading guide...</div>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const advisor = getAdvisorConfig();
  const site = getSiteConfig();
  const related = getAllArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.reviewedOn,
    author: {
      "@type": "Organization",
      name: site.agencyName,
      /* Replace with real advisor Person schema once profile is finalized:
      "@type": "Person",
      name: `${advisor.name}, ${advisor.credentials}`,
      */
    },
    publisher: {
      "@type": "Organization",
      name: site.agencyName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#4A5560]">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/research" className="hover:underline">
              Research
            </Link>{" "}
            / <span className="font-semibold text-[#1F3A5F]">{article.topic}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#E8EEF5] px-2.5 py-0.5 text-xs font-semibold text-[#1F3A5F]">
              {article.topic}
            </span>
            <span className="text-xs text-[#4A5560]">{article.readingTime}</span>
            {article.status && (
              <span className="rounded border border-[#B8923A] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#1F3A5F]">
                {article.status}
              </span>
            )}
          </div>

          <h1 className="mt-3 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            {article.title}
          </h1>

          {/* Byline */}
          <div className="mt-4 border-b border-[#DCE3EC] pb-4 text-sm text-[#4A5560]">
            By <strong className="text-[#1F3A5F]">{site.agencyName}</strong>
            {/* Restore advisor byline once real advisor info is added:
            By <strong className="text-[#1F3A5F]">{advisor.name}</strong> ({advisor.credentials})
            */}{" "}
            · Reviewed on <time dateTime={article.reviewedOn}>{article.reviewedOn}</time>
          </div>

          {/* Key Takeaway Callout */}
          {article.keyTakeaway && (
            <div className="mt-6 rounded-xl border-l-4 border-[#B8923A] bg-[#E8EEF5] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F3A5F]">
                Key Takeaway
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#1F3A5F]">{article.keyTakeaway}</p>
            </div>
          )}

          {/* Table of Contents */}
          {article.headings.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="mt-6 rounded-xl border border-[#DCE3EC] bg-[#F3F5F7] p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F3A5F]">
                In This Guide
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {article.headings
                  .filter((h) => h.level === 2)
                  .map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-[#1F3A5F] hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          )}

          {/* Article Body */}
          <div
            className="article-prose mt-8"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          {/* In-article CTA */}
          <div className="mt-10">
            <CtaBand
              headline="Want to see how this applies to your family?"
              subtext="Get a side-by-side carrier comparison in 4 quick steps."
              phone={site.phone}
              phoneHref={site.phoneHref}
              location={`article_${article.slug}`}
            />
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <section className="mt-12 border-t border-[#DCE3EC] pt-8">
              <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">Related Guides</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/research/${rel.slug}`}
                    className="rounded-xl border border-[#DCE3EC] bg-white p-4 hover:bg-[#F3F5F7]"
                  >
                    <span className="text-xs font-semibold text-[#B8923A]">{rel.topic}</span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#1F3A5F]">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}

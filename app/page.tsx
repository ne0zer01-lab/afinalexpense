import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  Clock,
  Download,
  Globe,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import {
  getAdvisorConfig,
  getAllArticles,
  getProducts,
  getReviewSummary,
  getReviews,
  getSiteConfig,
  showSampleContent,
} from "@/lib/content";
import { HeroMiniForm } from "@/components/HeroMiniForm";
import { TrustBar } from "@/components/TrustBar";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { CtaBand } from "@/components/CtaBand";

export function generateMetadata(): Metadata {
  const site = getSiteConfig();
  return {
    title: `${site.agencyName} | Life Insurance in ${site.city}, ${site.state}`,
    description: `Plain-language life insurance and final expense guidance for families in ${site.city}, ${site.state}. Compare ${site.carriersCount}+ carriers with a local independent advisor.`,
    alternates: { canonical: "/" },
  };
}

export default function HomePage() {
  const site = getSiteConfig();
  const advisor = getAdvisorConfig();
  const products = getProducts().filter((p) => p.slug !== "guaranteed-issue");
  const reviews = getReviews().slice(0, 3);
  const reviewSummary = getReviewSummary();
  const articles = getAllArticles().slice(0, 3);
  const isSample = showSampleContent();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: site.agencyName,
    description: site.tagline,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    areaServed: site.licensedStates,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* HERO — Designed to fit headline, mini-form, secondary CTAs & trust line cleanly on 390px mobile */}
      <section className="bg-gradient-to-b from-[#E8EEF5]/80 to-white py-5 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                {site.city}, {site.state} · Independent Life Insurance Brokerage
              </p>
              <h1 className="mt-1.5 font-heading text-2xl font-bold leading-tight text-[#1F3A5F] sm:text-4xl lg:text-5xl">
                Life insurance explained clearly, for families in {site.city}, {site.state}.
              </h1>
              <p className="mt-2 hidden text-base text-[#4A5560] sm:block sm:max-w-xl">
                Compare Term, Whole, Universal, and Final Expense coverage across{" "}
                {site.carriersCount}+ carriers with a local licensed advisor—zero pressure.
              </p>

              {/* Step 1 Hero Mini-Form */}
              <HeroMiniForm />

              {/* Secondary Actions */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1F3A5F] hover:text-[#2B4C7E]"
                >
                  <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  Call {site.phone}
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1F3A5F] underline underline-offset-2 hover:text-[#2B4C7E]"
                >
                  <Calendar className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  Book a 15-minute call
                </a>
              </div>

              {/* Trust Line */}
              <p className="mt-3 text-xs font-medium text-[#4A5560] sm:text-sm">
                Independent advisor since {site.yearFounded} &middot; {site.carriersCount}+ carriers
                compared
                {reviewSummary.count > 0 && (
                  <>
                    {" "}
                    &middot; {reviewSummary.average}&#9733; from {reviewSummary.count}{" "}
                    {reviewSummary.hasRealReviews ? "local reviews" : "sample reviews"}
                  </>
                )}
              </p>
            </div>

            {/* Desktop Advisor Preview Card — commented out until real advisor photo & bio are provided
            <div className="hidden rounded-2xl border border-[#DCE3EC] bg-white p-5 shadow-sm lg:block">
              <div className="flex items-center gap-4">
                <Image
                  src={advisor.photo}
                  alt={advisor.photoAlt}
                  width={96}
                  height={115}
                  priority
                  className="h-24 w-20 rounded-xl object-cover"
                />
                <div>
                  <span className="inline-block rounded bg-[#E8EEF5] px-2 py-0.5 text-[11px] font-semibold text-[#1F3A5F]">
                    Local Advisor {advisor.isSample && isSample ? "(SAMPLE)" : ""}
                  </span>
                  <h2 className="mt-1 font-heading text-xl font-bold text-[#1F3A5F]">
                    {advisor.name}
                  </h2>
                  <p className="text-xs font-medium text-[#4A5560]">{advisor.credentials}</p>
                  <p className="mt-1 text-xs text-[#4A5560]">
                    {advisor.yearsExperience} years experience · {advisor.languages.join(" & ")}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-[#F3F5F7] pt-3 text-sm italic text-[#4A5560]">
                &ldquo;{advisor.shortBio}&rdquo;
              </p>
              <Link
                href="/about"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1F3A5F] hover:text-[#2B4C7E]"
              >
                Meet {advisor.name.split(" ")[0]}
                <ArrowRight className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              </Link>
            </div>
            */}
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <TrustBar site={site} reviewSummary={reviewSummary} />

      {/* PRODUCT CARDS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
                Coverage options explained in plain English
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#4A5560]">
                Whether you are protecting a mortgage, raising young kids, or locking in final
                expense coverage, start with the option that fits your stage of life.
              </p>
            </div>
            <Link
              href="/tools/compare"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3A5F] hover:text-[#2B4C7E] hover:underline"
            >
              Compare all policy types
              <ArrowRight className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F3F5F7] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
            How working with an independent broker works
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Tell us a little",
                body: "Answer 4 quick steps online or over the phone—no SSN or sensitive medical records required.",
              },
              {
                step: "2",
                title: "We compare carriers",
                body: `We shop ${site.carriersCount}+ life insurance carriers to match your age, health profile, and budget.`,
              },
              {
                step: "3",
                title: "You decide, no pressure",
                body: "Review clear side-by-side numbers with a licensed advisor and apply only when you're ready.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE3EC] bg-white p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3A5F] font-heading text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#1F3A5F]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#4A5560]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET YOUR ADVISOR — commented out until real advisor photo & bio are provided
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[280px_1fr]">
            <div className="mx-auto w-full max-w-[260px]">
              <Image
                src={advisor.photo}
                alt={advisor.photoAlt}
                width={320}
                height={384}
                className="w-full rounded-xl object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                Meet Your Advisor {advisor.isSample && isSample ? "· SAMPLE PROFILE" : ""}
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
                {advisor.name}, {advisor.credentials}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#4A5560]">
                {advisor.title} · {advisor.yearsExperience} Years Experience
              </p>
              <p className="mt-4 text-base text-[#4A5560]">{advisor.shortBio}</p>
              <p className="mt-3 text-sm text-[#4A5560]">{advisor.personalLine}</p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4A5560]">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  Languages: {advisor.languages.join(", ")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  {advisor.communityInvolvement[0]}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold">
                  Read {advisor.name.split(" ")[0]}&apos;s Story
                </Link>
                <Link href="/get-a-quote" className="btn-secondary rounded-lg px-5 py-2.5 text-sm font-semibold">
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* FEATURED REVIEWS (hidden automatically if SHOW_SAMPLE_CONTENT=false and no real reviews exist) */}
      {reviews.length > 0 && (
        <section className="bg-[#F3F5F7] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
                  What local families say
                </h2>
                <p className="mt-1 text-sm text-[#4A5560]">
                  {reviewSummary.hasRealReviews
                    ? `Rated ${reviewSummary.average} out of 5 across ${reviewSummary.count} reviews`
                    : "Sample review cards shown in development mode (toggle SHOW_SAMPLE_CONTENT=false to hide)."}
                </p>
              </div>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1F3A5F] hover:text-[#2B4C7E] hover:underline"
              >
                All reviews
                <ArrowRight className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {reviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LEAD MAGNET BAND */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 rounded-2xl bg-[#1F3A5F] p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8923A]">
                Free 2026 Resource
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                Not ready for a quote? Download the Free Life Insurance Buyer&apos;s Guide.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#E8EEF5] sm:text-base">
                Learn how Term, Whole, Universal, and Final Expense policies work, what questions to
                ask before applying, and how to avoid overpaying.
              </p>
            </div>
            <Link
              href="/guide"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#1F3A5F] hover:bg-[#E8EEF5]"
            >
              <Download className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              Get the Free PDF Guide
            </Link>
          </div>
        </div>
      </section>

      {/* RESEARCH PREVIEW + CALCULATOR TEASER */}
      <section className="bg-[#F3F5F7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
                Plain-language research guides
              </h2>
              <p className="mt-1 text-base text-[#4A5560]">
                Clear answers before you ever speak with an agent.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1F3A5F] hover:underline"
            >
              Explore all articles
              <ArrowRight className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded bg-[#E8EEF5] px-2.5 py-0.5 text-xs font-semibold text-[#1F3A5F]">
                    <BookOpen className="h-3 w-3 text-[#B8923A]" aria-hidden="true" />
                    {article.topic}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#1F3A5F]">
                    <Link href={`/research/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5560]">{article.description}</p>
                </div>
                <p className="mt-4 text-xs font-medium text-[#4A5560]">{article.readingTime}</p>
              </article>
            ))}
          </div>

          {/* Calculator Teaser */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#DCE3EC] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8EEF5]">
                <Calculator className="h-6 w-6 text-[#B8923A]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-[#1F3A5F]">
                  Not sure how much coverage your family needs?
                </h3>
                <p className="mt-1 text-sm text-[#4A5560]">
                  Use our 60-second Coverage Calculator to estimate a personalized range based on
                  income, mortgage, and debts.
                </p>
              </div>
            </div>
            <Link
              href="/tools/coverage-calculator"
              className="btn-primary shrink-0 rounded-lg px-5 py-3 text-sm font-semibold"
            >
              Open Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* LOCAL BLOCK */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-2xl border border-[#DCE3EC] bg-white p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                Visit or Call Our Local Office
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
                Serving {site.city}, {site.state} &amp; Surrounding Communities
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[#4A5560]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1F3A5F]">Address:</strong> {site.address.line1},{" "}
                    {site.address.line2}, {site.address.city}, {site.address.state}{" "}
                    {site.address.zip}
                    <br />
                    <span className="text-xs">{site.address.landmarkDirections}</span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1F3A5F]">Hours:</strong> {site.hours.regular} ·{" "}
                    {site.hours.extended}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1F3A5F]">Languages:</strong>{" "}
                    {site.languages.join(", ")}
                  </span>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={site.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary rounded-lg px-4 py-2.5 text-sm font-semibold"
                >
                  Get Directions
                </a>
                <a
                  href={site.phoneHref}
                  className="btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  Call {site.phone}
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#E8EEF5]/40">
              <iframe
                title={`Map of ${site.agencyName} in ${site.city}, ${site.state}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
                )}&output=embed`}
                className="h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <CtaBand
          headline="Ready to see real options side by side?"
          subtext="Start your 4-step quote comparison online or call our Midland office directly."
          phone={site.phone}
          phoneHref={site.phoneHref}
          location="home_bottom_cta"
        />
      </div>
    </>
  );
}

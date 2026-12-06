import Image from "next/image";
import type { Metadata } from "next";
import { Award, Globe, MapPin, PlayCircle, Users } from "lucide-react";
import { getAdvisorConfig, getSiteConfig, showSampleContent } from "@/lib/content";
import { CtaBand } from "@/components/CtaBand";

export function generateMetadata(): Metadata {
  const site = getSiteConfig();
  return {
    title: `About ${site.agencyName}`,
    description: `Learn how ${site.agencyName} in ${site.city}, ${site.state} helps families compare Term, Whole, Universal, and Final Expense coverage without pressure.`,
    alternates: { canonical: "/about" },
  };
}

export default function AboutPage() {
  const site = getSiteConfig();
  const advisor = getAdvisorConfig();
  const isSample = showSampleContent();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Agency Overview (Active while advisor placeholder is commented out) */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            About Our Brokerage
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            {site.agencyName}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4A5560]">
            Serving families in {site.city}, {site.state} and across {site.licensedStates.join(", ")}.
            We are an independent insurance brokerage—meaning we compare options from multiple
            carriers instead of pushing a single company&apos;s plan.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#4A5560]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state}{" "}
              {site.address.zip}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              {site.languages.join(", ")}
            </span>
          </div>
        </div>

        {/* Fake Advisor Placeholder (Jordan Rivera) — commented out until real advisor bio & headshot are provided
        <div className="grid items-center gap-8 md:grid-cols-[280px_1fr]">
          <Image
            src={advisor.photo}
            alt={advisor.photoAlt}
            width={320}
            height={384}
            className="mx-auto w-full max-w-[260px] rounded-2xl object-cover shadow-sm"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
              About Your Advisor {advisor.isSample && isSample ? "· SAMPLE DATA" : ""}
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
              {advisor.name}, {advisor.credentials}
            </h1>
            <p className="mt-1 text-base font-medium text-[#4A5560]">
              {advisor.title} · {site.agencyName}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#4A5560]">
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                {advisor.yearsExperience} years experience
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                Licensed in {advisor.licensedStates.join(", ")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                {advisor.languages.join(", ")}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#4A5560]">{advisor.shortBio}</p>
            <p className="mt-3 text-sm italic text-[#4A5560]">{advisor.personalLine}</p>
          </div>
        </div>

        <section className="mt-12 space-y-4 rounded-xl border border-[#DCE3EC] bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">Why I Started This Practice</h2>
          {advisor.fullStory.map((para, i) => (
            <p key={i} className="text-base leading-relaxed text-[#4A5560]">
              {para}
            </p>
          ))}
        </section>

        <section className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#DCE3EC] bg-white p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#1F3A5F]">
              <Users className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
              Community Involvement
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A5560]">
              {advisor.communityInvolvement.map((c) => (
                <li key={c} className="border-b border-[#F3F5F7] pb-2 last:border-0">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#DCE3EC] bg-[#E8EEF5]/60 p-6 text-center">
            <PlayCircle className="h-10 w-10 text-[#B8923A]" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-lg font-bold text-[#1F3A5F]">
              {advisor.videoPlaceholder.title}
            </h2>
            <p className="mt-1 max-w-sm text-xs text-[#4A5560]">
              {advisor.videoPlaceholder.caption}
            </p>
          </div>
        </section>
        */}

        {/* Philosophy */}
        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">How We Work With Families</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {advisor.philosophy.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#DCE3EC] bg-[#F3F5F7] p-6">
                <h3 className="font-heading text-lg font-bold text-[#1F3A5F]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#4A5560]">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12">
          <CtaBand
            headline="Have a question about life insurance or final expense?"
            subtext="Start a quote request online or call our Midland office directly."
            phone={site.phone}
            phoneHref={site.phoneHref}
            location="about_page"
          />
        </div>
      </div>
    </div>
  );
}

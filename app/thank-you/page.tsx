import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, CheckCircle2, FileText, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thank You — Request Received",
  description: "Your request has been received by our licensed life insurance advisor.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const site = getSiteConfig();

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="rounded-xl border border-[#DCE3EC] bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF5]">
          <CheckCircle2 className="h-7 w-7 text-[#B8923A]" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-heading text-3xl font-bold text-[#1F3A5F]">
          Thank you — we&apos;ve received your request
        </h1>
        <p className="mt-3 text-base text-[#4A5560]">
          A state-licensed advisor at <strong>{site.agencyName}</strong> is reviewing your options
          across {site.carriersCount}+ carriers. During office hours ({site.hours.regular}), you can
          expect a call or email within <strong>2 business hours</strong>.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Life Insurance Quote Follow-Up")}`}
            className="btn-primary flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <Calendar className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Email Us Directly
          </a>
          <a
            href={site.phoneHref}
            className="btn-secondary flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Call {site.phone}
          </a>
        </div>

        <div className="mt-8 rounded-xl bg-[#E8EEF5] p-5">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[#1F3A5F]">
            <FileText className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
            While you wait
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-[#4A5560]">
            <li>
              <Link href="/tools/compare" className="font-medium text-[#1F3A5F] underline">
                Compare Term vs. Whole vs. Universal side by side
              </Link>
            </li>
            <li>
              <Link href="/research" className="font-medium text-[#1F3A5F] underline">
                Browse our plain-language life insurance guides
              </Link>
            </li>
            <li>
              <Link href="/guide" className="font-medium text-[#1F3A5F] underline">
                Download the free Life Insurance Buyer&apos;s Guide (PDF)
              </Link>
            </li>
          </ul>
        </div>

        <p className="mt-6 text-xs text-[#4A5560]">{site.disclosures.cannotBind}</p>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Shield } from "lucide-react";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Launching Soon",
  description: "Our new life insurance website is launching soon.",
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  const site = getSiteConfig();

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F3F5F7] px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-[#DCE3EC] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F3A5F]">
          <Shield className="h-6 w-6 text-[#B8923A]" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
          {site.city}, {site.state}
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F]">
          {site.agencyName}
        </h1>
        <p className="mt-3 text-base text-[#4A5560]">
          Our new life insurance &amp; final expense website is launching soon. In the meantime,
          please call or email our office directly.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={site.phoneHref}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
          >
            <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Call {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="btn-secondary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
          >
            <Mail className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            {site.email}
          </a>
        </div>

        <div className="mt-8 space-y-2 border-t border-[#F3F5F7] pt-6 text-xs text-[#4A5560]">
          <p className="flex items-center justify-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
            {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state}{" "}
            {site.address.zip}
          </p>
          <p className="flex items-center justify-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
            {site.hours.regular}
          </p>
        </div>
      </div>
    </div>
  );
}

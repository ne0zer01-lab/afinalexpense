import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { ExistingClientForm } from "@/components/ExistingClientForm";

export const metadata: Metadata = {
  title: "Existing Clients — Service Request, Phone & Email",
  description:
    "Submit a policy service request, claim inquiry, or billing question, or reach our Midland office directly by phone or email.",
  alternates: { canonical: "/existing-clients" },
};

export default function ExistingClientsPage() {
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Policyholder Support
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Existing Client Service Center
          </h1>
          <p className="mt-2 text-base text-[#4A5560]">
            Need help with a claim, billing update, or policy change? Send a quick request below or
            reach our office directly by phone or email.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <ExistingClientForm site={site} />

          <aside className="space-y-4">
            <div className="rounded-xl border border-[#DCE3EC] bg-[#E8EEF5] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                Direct Client Support
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <a
                    href={site.phoneHref}
                    className="font-heading text-lg font-bold text-[#1F3A5F] hover:underline"
                  >
                    {site.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-[#1F3A5F] hover:underline"
                  >
                    {site.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5 pt-1 text-[#4A5560]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    {site.hours.regular}
                    <br />
                    {site.hours.extended}
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

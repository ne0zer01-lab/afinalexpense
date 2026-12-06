import type { Metadata } from "next";
import { Clock, Globe, MapPin, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact our Midland, Texas life insurance office by phone, message, or in person.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const site = getSiteConfig();

  return (
    <div className="bg-[#F3F5F7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Get in Touch
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F] sm:text-4xl">
            Contact {site.agencyName}
          </h1>
          <p className="mt-2 text-base text-[#4A5560]">
            Call our {site.city} office, send a message, or schedule an appointment.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactForm site={site} />

          <div className="space-y-6">
            <div className="rounded-xl border border-[#DCE3EC] bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">Office Details</h2>
              <div className="mt-4 space-y-3 text-sm text-[#4A5560]">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <a href={site.phoneHref} className="font-semibold text-[#1F3A5F] hover:underline">
                    {site.phone}
                  </a>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    {site.address.line1}, {site.address.line2}
                    <br />
                    {site.address.city}, {site.address.state} {site.address.zip}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>
                    {site.hours.regular}
                    <br />
                    {site.hours.extended}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>Languages: {site.languages.join(", ")}</span>
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-white">
              <iframe
                title={`Map of ${site.agencyName} in ${site.city}, ${site.state}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
                )}&output=embed`}
                className="h-[240px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between border-t border-[#F3F5F7] px-4 py-2.5 text-xs text-[#4A5560]">
                <span>{site.address.landmarkDirections}</span>
                <a
                  href={site.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-semibold text-[#1F3A5F] hover:underline"
                >
                  Open in Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

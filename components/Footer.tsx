"use client";

import Link from "next/link";
import { Clock, Globe, MapPin, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface FooterProps {
  site: SiteConfig;
}

export function Footer({ site }: FooterProps) {
  return (
    <footer className="border-t border-[#DCE3EC] bg-[#1F3A5F] pb-20 text-[#E8EEF5] md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Agency Info */}
          <div>
            <h2 className="font-heading text-lg font-bold text-white">{site.agencyName}</h2>
            <p className="mt-2 text-sm text-[#E8EEF5]">{site.tagline}</p>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                <span>
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </p>
              <p>
                <a
                  href={site.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("get_directions_click", { location: "footer" })}
                  className="text-sm font-medium text-white underline underline-offset-2 hover:text-[#E8EEF5]"
                >
                  Get directions &rarr;
                </a>
              </p>
              <p className="flex items-center gap-2 pt-1">
                <Phone className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                <a
                  href={site.phoneHref}
                  onClick={() => track("click_to_call", { location: "footer" })}
                  className="font-semibold text-white hover:underline"
                >
                  {site.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Office Hours & Languages */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">Office Hours &amp; Service</h3>
            <div className="mt-3 space-y-2 text-sm">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                <span>
                  {site.hours.regular}
                  <br />
                  <span className="text-white/90">{site.hours.extended}</span>
                </span>
              </p>
              <p className="flex items-center gap-2 pt-1">
                <Globe className="h-4 w-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                <span>Languages: {site.languages.join(", ")}</span>
              </p>
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B8923A]">
                  Licensed States ({site.licensedStates.join(", ")})
                </p>
                <ul className="mt-1 space-y-0.5 text-xs text-[#E8EEF5]/90">
                  {site.licenses.map((lic) => (
                    <li key={lic.state}>
                      {lic.state}: {lic.licenseNumber}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Coverage & Tools */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">Explore Coverage</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/life-insurance/term" className="hover:text-white hover:underline">
                  Term Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/life-insurance/whole" className="hover:text-white hover:underline">
                  Whole Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/life-insurance/universal" className="hover:text-white hover:underline">
                  Universal Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/life-insurance/final-expense" className="hover:text-white hover:underline">
                  Final Expense Insurance
                </Link>
              </li>
              <li>
                <Link href="/tools/coverage-calculator" className="hover:text-white hover:underline">
                  Coverage Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/compare" className="hover:text-white hover:underline">
                  Compare Policy Types
                </Link>
              </li>
              <li>
                <Link href="/guide" className="hover:text-white hover:underline">
                  Free Buyer&apos;s Guide (PDF)
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">Agency &amp; Support</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white hover:underline">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white hover:underline">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/existing-clients" className="hover:text-white hover:underline">
                  Existing Clients (Claims &amp; Billing)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Disclosures */}
        <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-[#E8EEF5]/90">
          <p className="font-semibold text-white">{site.disclosures.cannotBind}</p>
          <p className="mt-1.5">
            {site.disclosures.notACarrier} {site.disclosures.carrierNeutral}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <p>
              &copy; 2026 {site.agencyName}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/privacy" className="hover:text-white hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white hover:underline">
                Terms of Use
              </Link>
              <Link href="/disclosures" className="hover:text-white hover:underline">
                Licensing &amp; Disclosures
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

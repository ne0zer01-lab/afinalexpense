"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, Shield, X } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface HeaderProps {
  site: SiteConfig;
}

export function Header({ site }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3EC] bg-white/95 backdrop-blur">
      {/* Top utility strip: Existing client? + Office hours */}
      <div className="bg-[#1F3A5F] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <span className="hidden text-[#E8EEF5] sm:inline">
            Serving {site.city}, {site.stateAbbr} &amp; {site.licensedStates.join(", ")} ·{" "}
            {site.hours.regular}
          </span>
          <span className="text-[#E8EEF5] sm:hidden">
            {site.city}, {site.stateAbbr} · Independent Advisor
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/existing-clients"
              className="font-medium text-[#E8EEF5] underline-offset-2 hover:text-white hover:underline"
            >
              Existing client?
            </Link>
            <a
              href={site.phoneHref}
              onClick={() => track("click_to_call", { location: "header_top" })}
              className="hidden items-center gap-1 font-semibold text-white hover:text-[#E8EEF5] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F3A5F] text-white">
            <Shield className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-base font-bold leading-tight text-[#1F3A5F] sm:text-lg">
              {site.agencyName}
            </span>
            <span className="text-[11px] font-medium text-[#4A5560]">
              Independent Life Insurance
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <Link href="/life-insurance" className="text-sm font-medium text-[#4A5560] hover:text-[#1F3A5F]">
            Life Insurance
          </Link>
          <Link href="/research" className="text-sm font-medium text-[#4A5560] hover:text-[#1F3A5F]">
            Research
          </Link>
          <Link href="/tools/coverage-calculator" className="text-sm font-medium text-[#4A5560] hover:text-[#1F3A5F]">
            Tools
          </Link>
          <Link href="/about" className="text-sm font-medium text-[#4A5560] hover:text-[#1F3A5F]">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium text-[#4A5560] hover:text-[#1F3A5F]">
            Contact
          </Link>
        </nav>

        {/* Desktop phone + CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={site.phoneHref}
            onClick={() => track("click_to_call", { location: "header_main" })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3A5F] hover:text-[#2B4C7E]"
          >
            <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            {site.phone}
          </a>

          <Link
            href="/get-a-quote"
            onClick={() => track("cta_click", { location: "header" })}
            className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
          >
            Get My Quote
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg border border-[#DCE3EC] p-2 text-[#1F3A5F]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DCE3EC] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            <Link href="/life-insurance" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              Life Insurance
            </Link>
            <Link href="/research" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              Research Articles
            </Link>
            <Link href="/tools/coverage-calculator" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              Coverage Calculator
            </Link>
            <Link href="/tools/compare" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              Compare Policies
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              About Us
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#1F3A5F]">
              Contact Us
            </Link>
            <Link href="/existing-clients" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-base font-medium text-[#4A5560]">
              Existing Clients
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-[#DCE3EC] pt-3">
              <a
                href={site.phoneHref}
                onClick={() => track("click_to_call", { location: "mobile_menu" })}
                className="btn-secondary flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link
                href="/get-a-quote"
                onClick={() => {
                  track("cta_click", { location: "mobile_menu" });
                  setMobileMenuOpen(false);
                }}
                className="btn-primary rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
              >
                Get My Quote
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

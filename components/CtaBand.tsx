"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { track } from "@/lib/analytics";

interface CtaBandProps {
  headline: string;
  subtext?: string;
  buttonLabel?: string;
  buttonHref?: string;
  phone: string;
  phoneHref: string;
  location: string;
}

export function CtaBand({
  headline,
  subtext,
  buttonLabel = "Start My Quote",
  buttonHref = "/get-a-quote",
  phone,
  phoneHref,
  location,
}: CtaBandProps) {
  return (
    <section className="rounded-xl bg-[#E8EEF5] px-6 py-8 sm:px-10 sm:py-10">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-[#1F3A5F] sm:text-3xl">
            {headline}
          </h2>
          {subtext && <p className="mt-2 text-base text-[#4A5560]">{subtext}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={buttonHref}
            onClick={() => track("cta_click", { location })}
            className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold sm:text-base"
          >
            {buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={phoneHref}
            onClick={() => track("click_to_call", { location })}
            className="btn-secondary inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold sm:text-base"
          >
            <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            {phone}
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, Lock, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface GuideFormProps {
  site: SiteConfig;
}

export function GuideForm({ site }: GuideFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !consent) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "guide",
          firstName,
          email,
          phone,
          consent,
          honeypot,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      track("guide_submit", { hasPhone: Boolean(phone.trim()) });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-[#B8923A]" aria-hidden="true" />
        <h2 className="mt-3 font-heading text-2xl font-bold text-[#1F3A5F]">
          Your Buyer&apos;s Guide is ready
        </h2>
        <p className="mt-2 text-sm text-[#4A5560]">
          Download your copy below. Whenever you&apos;re ready to compare real carrier options,
          we&apos;re here to help.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/downloads/life-insurance-buyers-guide.pdf"
            download
            className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <Download className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Download PDF Guide
          </a>
          <Link
            href="/get-a-quote"
            className="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            Start a Quote Comparison
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">Get Your Free PDF Copy</h2>
      <p className="mt-1 text-sm text-[#4A5560]">
        Enter your name and email for instant download access.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
        <div>
          <label htmlFor="guide-name" className="block text-sm font-semibold text-[#1F3A5F]">
            First name *
          </label>
          <input
            id="guide-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
        <div>
          <label htmlFor="guide-email" className="block text-sm font-semibold text-[#1F3A5F]">
            Email address *
          </label>
          <input
            id="guide-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
        <div>
          <label htmlFor="guide-phone" className="block text-sm font-semibold text-[#1F3A5F]">
            Phone number (optional)
          </label>
          <input
            id="guide-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A5560]">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#1F3A5F]"
          />
          <span>
            I agree to receive the PDF guide and occasional follow-up from {site.agencyName}. We
            never sell your information.{" "}
            <Link href="/privacy" className="font-semibold text-[#1F3A5F] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold"
        >
          <Download className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
          {status === "submitting" ? "Preparing Guide..." : "Download the Free Guide"}
        </button>

        {status === "error" && (
          <p className="text-xs font-medium text-red-700">
            Something went wrong. Please try again or call {site.phone}.
          </p>
        )}
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F5F7] pt-4 text-xs text-[#4A5560]">
        <span className="inline-flex items-center gap-1">
          <Lock className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
          No spam, unsubscribe anytime
        </span>
        <a
          href={site.phoneHref}
          onClick={() => track("click_to_call", { location: "guide_form" })}
          className="inline-flex items-center gap-1 font-semibold text-[#1F3A5F] hover:underline"
        >
          <Phone className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
          {site.phone}
        </a>
      </div>
    </div>
  );
}

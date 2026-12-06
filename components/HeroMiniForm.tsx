"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

const COVERAGE_OPTIONS = [
  { value: "term", label: "Term Life" },
  { value: "whole", label: "Whole Life" },
  { value: "universal", label: "Universal Life" },
  { value: "final-expense", label: "Final Expense" },
  { value: "not-sure", label: "Not sure yet" },
];

export function HeroMiniForm() {
  const router = useRouter();
  const [coverageType, setCoverageType] = useState("term");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanedZip = zip.trim();
    if (!/^\d{5}$/.test(cleanedZip)) {
      setZipError("Enter a 5-digit ZIP code");
      return;
    }
    setZipError("");

    try {
      const existing = JSON.parse(sessionStorage.getItem("jwb_quote_wizard") || "{}");
      sessionStorage.setItem(
        "jwb_quote_wizard",
        JSON.stringify({ ...existing, coverageType, zip: cleanedZip })
      );
    } catch {
      // Ignore storage errors
    }

    track("quote_step_complete", { step: 1, source: "hero_mini_form", coverageType });
    router.push(`/get-a-quote?type=${encodeURIComponent(coverageType)}&zip=${encodeURIComponent(cleanedZip)}&step=2`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 rounded-xl border border-[#DCE3EC] bg-white p-3.5 shadow-sm sm:mt-5 sm:p-4"
      aria-label="Start your life insurance quote"
    >
      <div className="grid gap-2.5 sm:grid-cols-[1fr_140px_auto] sm:items-end">
        <div>
          <label htmlFor="hero-coverage-type" className="block text-xs font-semibold text-[#1F3A5F]">
            Coverage type
          </label>
          <select
            id="hero-coverage-type"
            value={coverageType}
            onChange={(e) => setCoverageType(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] px-3 py-2.5 text-sm font-medium text-[#1F3A5F] focus:border-[#2B4C7E] focus:bg-white"
          >
            {COVERAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hero-zip" className="block text-xs font-semibold text-[#1F3A5F]">
            ZIP code
          </label>
          <input
            id="hero-zip"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={5}
            value={zip}
            onChange={(e) => {
              setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
              if (zipError) setZipError("");
            }}
            placeholder="79705"
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] px-3 py-2.5 text-sm font-medium text-[#1F3A5F] placeholder:text-[#4A5560]/60 focus:border-[#2B4C7E] focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="btn-primary inline-flex h-[42px] items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap"
        >
          See My Options
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {zipError && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          {zipError}
        </p>
      )}
    </form>
  );
}

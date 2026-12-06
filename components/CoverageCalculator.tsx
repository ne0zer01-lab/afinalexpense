"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface CoverageCalculatorProps {
  site: SiteConfig;
}

export function CoverageCalculator({ site }: CoverageCalculatorProps) {
  const [annualIncome, setAnnualIncome] = useState(75000);
  const [yearsToReplace, setYearsToReplace] = useState(10);
  const [mortgage, setMortgage] = useState(220000);
  const [otherDebts, setOtherDebts] = useState(25000);
  const [education, setEducation] = useState(40000);
  const [existingCoverage, setExistingCoverage] = useState(50000);
  const [calculated, setCalculated] = useState(false);

  // Email capture state
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const grossNeed =
    annualIncome * yearsToReplace + mortgage + otherDebts + education + 15000;
  const netNeed = Math.max(25000, grossNeed - existingCoverage);
  const lowRange = Math.round((netNeed * 0.85) / 25000) * 25000;
  const highRange = Math.round((netNeed * 1.15) / 25000) * 25000;

  function handleCalculate(e: FormEvent) {
    e.preventDefault();
    setCalculated(true);
    track("calculator_complete", {
      lowRange,
      highRange,
      yearsToReplace,
    });
  }

  async function handleEmailSummary(e: FormEvent) {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !consent) return;
    setEmailStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "calculator",
          firstName,
          email,
          consent,
          coverageAmount: netNeed,
          calculatorSummary: `Estimated range: $${lowRange.toLocaleString()} - $${highRange.toLocaleString()} (Income $${annualIncome}/yr x ${yearsToReplace} yrs, Mortgage $${mortgage}, Debts $${otherDebts}, Education $${education}, Existing $${existingCoverage})`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setEmailStatus("sent");
    } catch {
      setEmailStatus("error");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
      <form
        onSubmit={handleCalculate}
        className="space-y-5 rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
          Your Household Numbers
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-income" className="block text-sm font-semibold text-[#1F3A5F]">
              Annual income to protect ($)
            </label>
            <input
              id="calc-income"
              type="number"
              inputMode="numeric"
              min={0}
              step={5000}
              value={annualIncome}
              onChange={(e) => setAnnualIncome(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>

          <div>
            <label htmlFor="calc-years" className="block text-sm font-semibold text-[#1F3A5F]">
              Years of income replacement
            </label>
            <input
              id="calc-years"
              type="number"
              inputMode="numeric"
              min={1}
              max={30}
              value={yearsToReplace}
              onChange={(e) => setYearsToReplace(Math.max(1, Number(e.target.value) || 1))}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>

          <div>
            <label htmlFor="calc-mortgage" className="block text-sm font-semibold text-[#1F3A5F]">
              Remaining mortgage balance ($)
            </label>
            <input
              id="calc-mortgage"
              type="number"
              inputMode="numeric"
              min={0}
              step={5000}
              value={mortgage}
              onChange={(e) => setMortgage(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>

          <div>
            <label htmlFor="calc-debts" className="block text-sm font-semibold text-[#1F3A5F]">
              Other debts (auto, cards, loans) ($)
            </label>
            <input
              id="calc-debts"
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              value={otherDebts}
              onChange={(e) => setOtherDebts(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>

          <div>
            <label htmlFor="calc-education" className="block text-sm font-semibold text-[#1F3A5F]">
              Kids&apos; education fund goal ($)
            </label>
            <input
              id="calc-education"
              type="number"
              inputMode="numeric"
              min={0}
              step={5000}
              value={education}
              onChange={(e) => setEducation(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>

          <div>
            <label htmlFor="calc-existing" className="block text-sm font-semibold text-[#1F3A5F]">
              Existing life insurance / savings ($)
            </label>
            <input
              id="calc-existing"
              type="number"
              inputMode="numeric"
              min={0}
              step={5000}
              value={existingCoverage}
              onChange={(e) => setExistingCoverage(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary rounded-lg px-6 py-3 text-sm font-semibold">
          Calculate My Coverage Range
        </button>
      </form>

      {/* Output & Optional Email Capture */}
      <div className="space-y-5">
        <div className="rounded-xl border border-[#DCE3EC] bg-[#E8EEF5] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Estimated Coverage Range {calculated ? "(Updated)" : "(Live Preview)"}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-[#1F3A5F]">
            ${lowRange.toLocaleString()} – ${highRange.toLocaleString()}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#4A5560]">
            Includes an estimated $15,000 for final expenses, minus your existing coverage/savings.
            This is an educational estimate, not financial advice.
          </p>
          <Link
            href="/get-a-quote"
            className="btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            See Quotes for This Range
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Optional Email Me This */}
        <div className="rounded-xl border border-[#DCE3EC] bg-white p-6">
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#1F3A5F]">
            <Mail className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Email me this summary
          </h3>
          {emailStatus === "sent" ? (
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#1F3A5F]">
              <CheckCircle2 className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              Sent! Our advisor will follow up with carrier options for this range.
            </p>
          ) : (
            <form onSubmit={handleEmailSummary} className="mt-3 space-y-3">
              <input
                type="text"
                required
                placeholder="First name"
                aria-label="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
              />
              <input
                type="email"
                required
                placeholder="Email address"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
              />
              <label className="flex items-start gap-2 text-xs text-[#4A5560]">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#1F3A5F]"
                />
                <span>
                  Send my estimate and allow {site.agencyName} to email me follow-up options.{" "}
                  <Link href="/privacy" className="underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
              <button
                type="submit"
                disabled={emailStatus === "sending"}
                className="btn-secondary w-full rounded-lg py-2.5 text-sm font-semibold"
              >
                {emailStatus === "sending" ? "Sending..." : "Email My Estimate"}
              </button>
              {emailStatus === "error" && (
                <p className="text-xs text-red-700">Could not send. Please try again.</p>
              )}
            </form>
          )}
        </div>

        {/* Phone visible beside form */}
        <div className="rounded-xl border border-[#DCE3EC] bg-[#F3F5F7] p-4 text-sm">
          <p className="font-semibold text-[#1F3A5F]">Questions about your numbers?</p>
          <a
            href={site.phoneHref}
            onClick={() => track("click_to_call", { location: "calculator_sidebar" })}
            className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#1F3A5F] hover:underline"
          >
            <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
            Call {site.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

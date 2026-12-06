"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface ExistingClientFormProps {
  site: SiteConfig;
}

const REQUEST_TYPES = [
  "File a Life Insurance Claim",
  "Billing / Payment Update",
  "Beneficiary or Policy Change",
  "Policy Review / General Question",
];

export function ExistingClientForm({ site }: ExistingClientFormProps) {
  const [requestType, setRequestType] = useState(REQUEST_TYPES[0]);
  const [firstName, setFirstName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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
          source: "existing-client",
          firstName,
          phone,
          email,
          message: `Request Type: ${requestType}${message.trim() ? `\nDetails: ${message.trim()}` : ""}`,
          consent,
          honeypot,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-[#B8923A]" aria-hidden="true" />
        <h2 className="mt-3 font-heading text-2xl font-bold text-[#1F3A5F]">
          Service Request Received
        </h2>
        <p className="mt-2 text-sm text-[#4A5560]">
          Thank you! Our office has received your request and will follow up during business hours.
          For urgent claim or policy help, call{" "}
          <a href={site.phoneHref} className="font-semibold text-[#1F3A5F] underline">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
        Submit a Policy Service Request
      </h2>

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
        <label htmlFor="client-request-type" className="block text-sm font-semibold text-[#1F3A5F]">
          How can we help?
        </label>
        <select
          id="client-request-type"
          value={requestType}
          onChange={(e) => setRequestType(e.target.value)}
          className="mt-1 w-full rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] px-3.5 py-2.5 text-sm text-[#1F3A5F] focus:border-[#2B4C7E] focus:bg-white"
        >
          {REQUEST_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="client-name" className="block text-sm font-semibold text-[#1F3A5F]">
            Full Name *
          </label>
          <input
            id="client-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
        <div>
          <label htmlFor="client-phone" className="block text-sm font-semibold text-[#1F3A5F]">
            Phone Number *
          </label>
          <input
            id="client-phone"
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(806) 555-0199"
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="client-email" className="block text-sm font-semibold text-[#1F3A5F]">
          Email Address *
        </label>
        <input
          id="client-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
        />
      </div>

      <div>
        <label htmlFor="client-details" className="block text-sm font-semibold text-[#1F3A5F]">
          Details (optional — e.g., carrier name or what you need updated)
        </label>
        <textarea
          id="client-details"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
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
          I agree to be contacted by {site.agencyName} regarding my policy service request.{" "}
          <Link href="/privacy" className="font-semibold text-[#1F3A5F] underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary rounded-lg px-6 py-3 text-sm font-semibold"
        >
          {status === "submitting" ? "Sending..." : "Submit Request"}
        </button>
        <a
          href={site.phoneHref}
          onClick={() => track("click_to_call", { location: "existing_clients_form" })}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3A5F] hover:underline"
        >
          <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
          Or call {site.phone}
        </a>
      </div>

      {status === "error" && (
        <p className="text-xs text-red-700">
          Unable to submit right now. Please call {site.phone} or email {site.email}.
        </p>
      )}
    </form>
  );
}

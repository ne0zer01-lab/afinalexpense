"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface ContactFormProps {
  site: SiteConfig;
}

export function ContactForm({ site }: ContactFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
          source: "contact",
          firstName,
          email,
          phone,
          message,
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
        <h2 className="mt-3 font-heading text-2xl font-bold text-[#1F3A5F]">Message received</h2>
        <p className="mt-2 text-sm text-[#4A5560]">
          Thank you! Our office will reply within one business day. For immediate assistance, call{" "}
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
      <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">Send a Message</h2>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1F3A5F]">
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#1F3A5F]">
            Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1F3A5F]">
          Email *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1F3A5F]">
          How can we help?
        </label>
        <textarea
          id="contact-message"
          rows={4}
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
          I agree to be contacted by {site.agencyName} regarding my inquiry.{" "}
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
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
        <a
          href={site.phoneHref}
          onClick={() => track("click_to_call", { location: "contact_form" })}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3A5F] hover:underline"
        >
          <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
          Or call {site.phone}
        </a>
      </div>

      {status === "error" && (
        <p className="text-xs text-red-700">Unable to send right now. Please call {site.phone}.</p>
      )}
    </form>
  );
}

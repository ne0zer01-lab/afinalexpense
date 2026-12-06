"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

export function ConsentBanner() {
  const [status, setStatus] = useState<"granted" | "denied" | "unset" | "loading">("loading");

  useEffect(() => {
    setStatus(getAnalyticsConsent());
  }, []);

  useEffect(() => {
    if (status !== "granted") return;
    const gaId = process.env.NEXT_PUBLIC_GA4_ID;
    if (!gaId) return;

    if (!document.getElementById("ga4-script")) {
      const s = document.createElement("script");
      s.id = "ga4-script";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId);
    }
  }, [status]);

  if (status !== "unset") return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and analytics consent"
      className="fixed bottom-16 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-[#DCE3EC] bg-white p-4 shadow-lg md:bottom-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#4A5560]">
          We use essential storage to save your quote progress and optional analytics cookies to
          improve our guides. Read our{" "}
          <Link href="/privacy" className="font-medium text-[#1F3A5F] underline hover:text-[#2B4C7E]">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAnalyticsConsent("denied");
              setStatus("denied");
            }}
            className="btn-secondary rounded-lg px-3.5 py-2 text-sm font-medium"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => {
              setAnalyticsConsent("granted");
              setStatus("granted");
            }}
            className="btn-primary rounded-lg px-4 py-2 text-sm font-medium"
          >
            Accept Analytics
          </button>
        </div>
      </div>
    </div>
  );
}

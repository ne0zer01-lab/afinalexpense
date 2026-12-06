"use client";

export type AnalyticsEventName =
  | "cta_click"
  | "click_to_call"
  | "get_directions_click"
  | "quote_step_view"
  | "quote_step_complete"
  | "quote_submit"
  | "guide_submit"
  | "calculator_complete"
  | "agent_search"
  | "faq_expand";

const CONSENT_KEY = "jwb_analytics_consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getAnalyticsConsent(): "granted" | "denied" | "unset" {
  if (typeof window === "undefined") return "unset";
  const val = window.localStorage.getItem(CONSENT_KEY);
  if (val === "granted" || val === "denied") return val;
  return "unset";
}

export function setAnalyticsConsent(status: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, status);
  window.dispatchEvent(new CustomEvent("jwb-consent-change", { detail: status }));
}

export function track(event: AnalyticsEventName, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[Analytics]", event, params);
  }
}

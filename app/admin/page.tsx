import type { Metadata } from "next";
import { AdminSetupForm } from "@/components/AdminSetupForm";

export const metadata: Metadata = {
  title: "Agency Onboarding & Content Setup",
  description: "Internal setup form to populate agency details, licenses, advisor profile, and reviews.",
  robots: { index: false, follow: false },
};

export default function AdminSetupPage() {
  return (
    <div className="bg-[#F3F5F7] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="inline-block rounded bg-[#1F3A5F] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            Owner Setup Form
          </span>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#1F3A5F]">
            Populate Your Agency Information
          </h1>
          <p className="mt-1 text-sm text-[#4A5560]">
            Fill out each section below and click <strong>Save All Changes</strong> at the bottom to
            replace placeholder details across the website.
          </p>
        </div>

        <AdminSetupForm />
      </div>
    </div>
  );
}

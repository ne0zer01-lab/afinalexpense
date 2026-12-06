import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Licensing & Disclosures",
  description: "State insurance licensing, brokerage disclosures, and carrier neutrality notice.",
  alternates: { canonical: "/disclosures" },
};

export default function DisclosuresPage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="inline-block rounded border border-[#B8923A] bg-[#E8EEF5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F3A5F]">
          TEMPLATE — NEEDS LICENSED &amp; ATTORNEY REVIEW
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-[#1F3A5F]">
          Licensing &amp; Regulatory Disclosures
        </h1>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#4A5560]">
          <div className="rounded-xl bg-[#E8EEF5] p-5 text-[#1F3A5F]">
            <p className="font-semibold">{site.disclosures.cannotBind}</p>
          </div>
          <p>{site.disclosures.notACarrier}</p>
          <p>{site.disclosures.carrierNeutral}</p>

          <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
            State License Numbers
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            {site.licenses.map((lic) => (
              <li key={lic.state}>
                <strong>{lic.state}:</strong> {lic.licenseNumber}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

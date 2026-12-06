import { Award, Building2, MapPin, Star } from "lucide-react";
import type { SiteConfig } from "@/lib/types";

interface TrustBarProps {
  site: SiteConfig;
  reviewSummary: { average: number; count: number; hasRealReviews: boolean };
}

export function TrustBar({ site, reviewSummary }: TrustBarProps) {
  return (
    <section
      aria-label="Agency trust highlights"
      className="border-y border-[#DCE3EC] bg-[#F3F5F7]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
        <div className="flex items-center gap-3">
          <Award className="h-6 w-6 shrink-0 text-[#B8923A]" aria-hidden="true" />
          <div>
            <p className="font-heading text-lg font-bold text-[#1F3A5F]">
              Since {site.yearFounded}
            </p>
            <p className="text-xs text-[#4A5560]">Independent local brokerage</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="h-6 w-6 shrink-0 text-[#B8923A]" aria-hidden="true" />
          <div>
            <p className="font-heading text-lg font-bold text-[#1F3A5F]">
              {site.licensedStates.length} States Licensed
            </p>
            <p className="text-xs text-[#4A5560]">{site.licensedStates.join(", ")}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 shrink-0 text-[#B8923A]" aria-hidden="true" />
          <div>
            <p className="font-heading text-lg font-bold text-[#1F3A5F]">
              {site.carriersCount}+ Carriers
            </p>
            <p className="text-xs text-[#4A5560]">Compared side by side</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Star className="h-6 w-6 shrink-0 fill-[#B8923A] text-[#B8923A]" aria-hidden="true" />
          <div>
            {reviewSummary.count > 0 ? (
              <>
                <p className="font-heading text-lg font-bold text-[#1F3A5F]">
                  {reviewSummary.average} / 5.0
                </p>
                <p className="text-xs text-[#4A5560]">
                  From {reviewSummary.count} {reviewSummary.hasRealReviews ? "local reviews" : "sample reviews"}
                </p>
              </>
            ) : (
              <>
                <p className="font-heading text-lg font-bold text-[#1F3A5F]">
                  Personal Service
                </p>
                <p className="text-xs text-[#4A5560]">Direct licensed advisor</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

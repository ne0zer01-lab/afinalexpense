"use client";

import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

interface MobileBottomBarProps {
  site: SiteConfig;
}

export function MobileBottomBar({ site }: MobileBottomBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE3EC] bg-white px-3 py-2 shadow-[0_-4px_12px_rgba(31,58,95,0.08)] md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={site.phoneHref}
          onClick={() => track("click_to_call", { location: "mobile_sticky_bar" })}
          className="btn-secondary flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold"
        >
          <Phone className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
          Call
        </a>
        <Link
          href="/get-a-quote"
          onClick={() => track("cta_click", { location: "mobile_sticky_bar" })}
          className="btn-primary flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold"
        >
          Get a Quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

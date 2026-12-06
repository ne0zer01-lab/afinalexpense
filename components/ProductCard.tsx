"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileCheck2,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import type { ProductInfo } from "@/lib/types";
import { track } from "@/lib/analytics";

const ICON_MAP = {
  ShieldCheck,
  Landmark,
  SlidersHorizontal,
  HeartHandshake,
  FileCheck2,
} as const;

interface ProductCardProps {
  product: ProductInfo;
}

export function ProductCard({ product }: ProductCardProps) {
  const Icon = ICON_MAP[product.icon as keyof typeof ICON_MAP] ?? ShieldCheck;
  const wizardProduct = product.slug === "final-expense" ? "final-expense" : product.slug;

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E8EEF5] text-[#1F3A5F]">
          <Icon className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-[#1F3A5F]">
          <Link href={`/life-insurance/${product.slug}`} className="hover:text-[#2B4C7E] hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4A5560]">{product.oneLiner}</p>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F3F5F7] pt-4">
        <Link
          href={`/get-a-quote?type=${encodeURIComponent(wizardProduct)}`}
          onClick={() => track("cta_click", { location: `product_card_${product.slug}` })}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3A5F] hover:text-[#2B4C7E]"
        >
          Start my quote
          <ArrowRight className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
        </Link>
        <Link
          href={`/life-insurance/${product.slug}`}
          className="text-xs font-medium text-[#4A5560] hover:text-[#1F3A5F] hover:underline"
        >
          Learn more
        </Link>
      </div>
    </article>
  );
}

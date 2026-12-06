"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/types";
import { track } from "@/lib/analytics";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  function toggle(item: FaqItem) {
    const next = openId === item.id ? null : item.id;
    setOpenId(next);
    if (next) {
      track("faq_expand", { id: item.id, question: item.question });
    }
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="rounded-xl border border-[#DCE3EC] bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8923A]">
                  {item.category}
                </span>
                <span className="mt-0.5 block font-heading text-lg font-bold text-[#1F3A5F]">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1F3A5F] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#F3F5F7] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#4A5560]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

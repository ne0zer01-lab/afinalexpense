"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { ArticleMeta } from "@/lib/types";

const TOPICS = ["All", "Basics", "Cost", "Health", "Families", "Business", "Retirement"];

interface ResearchHubClientProps {
  articles: ArticleMeta[];
}

export function ResearchHubClient({ articles }: ResearchHubClientProps) {
  const [activeTopic, setActiveTopic] = useState("All");

  const filtered =
    activeTopic === "All"
      ? articles
      : articles.filter((a) => a.topic.toLowerCase() === activeTopic.toLowerCase());

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            role="tab"
            aria-selected={activeTopic === topic}
            onClick={() => setActiveTopic(topic)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTopic === topic
                ? "bg-[#1F3A5F] text-white"
                : "border border-[#DCE3EC] bg-white text-[#4A5560] hover:bg-[#E8EEF5]"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded bg-[#E8EEF5] px-2.5 py-0.5 text-xs font-semibold text-[#1F3A5F]">
                  <BookOpen className="h-3 w-3 text-[#B8923A]" aria-hidden="true" />
                  {article.topic}
                </span>
                <span className="text-xs text-[#4A5560]">{article.readingTime}</span>
              </div>
              <h2 className="mt-3 font-heading text-xl font-bold text-[#1F3A5F]">
                <Link href={`/research/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-[#4A5560]">{article.description}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#F3F5F7] pt-3 text-xs text-[#4A5560]">
              <span>Reviewed {article.reviewedOn}</span>
              <Link
                href={`/research/${article.slug}`}
                className="font-semibold text-[#1F3A5F] hover:underline"
              >
                Read guide &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MapPin, Phone, Search } from "lucide-react";
import type { AgentProfile } from "@/lib/types";
import { track } from "@/lib/analytics";

interface AgentDirectoryClientProps {
  agents: AgentProfile[];
}

export function AgentDirectoryClient({ agents }: AgentDirectoryClientProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [stateFilter, setStateFilter] = useState("ALL");

  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const states = useMemo(() => {
    const map = new Map<string, { abbr: string; name: string; slug: string }>();
    agents.forEach((a) => map.set(a.stateAbbr, { abbr: a.stateAbbr, name: a.state, slug: a.stateSlug }));
    return Array.from(map.values());
  }, [agents]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => {
      if (stateFilter !== "ALL" && a.stateAbbr !== stateFilter) return false;
      if (!q) return true;
      const fullName = `${a.firstName} ${a.lastName}`.toLowerCase();
      return (
        fullName.includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.state.toLowerCase().includes(q) ||
        a.zip.includes(q)
      );
    });
  }, [agents, query, stateFilter]);

  return (
    <div className="space-y-8">
      {/* Search & State Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#DCE3EC] bg-white p-5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="directory-search" className="sr-only">
            Search by agent name, city, or ZIP code
          </label>
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5560]" />
          <input
            id="directory-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              track("agent_search", { query: e.target.value, source: "directory" });
            }}
            placeholder="Search by ZIP code, city, or advisor name..."
            className="w-full rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] py-2.5 pl-10 pr-4 text-sm text-[#1F3A5F] focus:border-[#2B4C7E] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStateFilter("ALL")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
              stateFilter === "ALL"
                ? "bg-[#1F3A5F] text-white"
                : "border border-[#DCE3EC] bg-white text-[#4A5560]"
            }`}
          >
            All States
          </button>
          {states.map((s) => (
            <button
              key={s.abbr}
              type="button"
              onClick={() => setStateFilter(s.abbr)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                stateFilter === s.abbr
                  ? "bg-[#1F3A5F] text-white"
                  : "border border-[#DCE3EC] bg-white text-[#4A5560]"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* State Quick Links */}
      {states.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#4A5560]">
          <span className="font-semibold text-[#1F3A5F]">Browse by state:</span>
          {states.map((s) => (
            <Link
              key={s.slug}
              href={`/agents/${s.slug}`}
              className="font-medium text-[#1F3A5F] underline hover:text-[#2B4C7E]"
            >
              {s.name}
            </Link>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((agent) => (
            <article
              key={agent.slug}
              className="flex flex-col justify-between rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
                      <Link
                        href={`/agents/${agent.stateSlug}/${agent.citySlug}/${agent.slug}`}
                        className="hover:underline"
                      >
                        {agent.firstName} {agent.lastName}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-[#4A5560]">{agent.credentials}</p>
                  </div>
                  {agent.isSample && (
                    <span className="rounded bg-[#E8EEF5] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#1F3A5F]">
                      Sample Data
                    </span>
                  )}
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-[#1F3A5F]">
                  <MapPin className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
                  {agent.city}, {agent.stateAbbr} {agent.zip}
                </p>
                <p className="mt-2 text-sm text-[#4A5560]">{agent.bio}</p>
                <p className="mt-3 text-xs text-[#4A5560]">
                  <strong>Languages:</strong> {agent.languages.join(", ")} ·{" "}
                  <strong>Licensed:</strong> {agent.licensedStates.join(", ")}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F3F5F7] pt-4">
                <Link
                  href={`/agents/${agent.stateSlug}/${agent.citySlug}/${agent.slug}`}
                  className="btn-primary rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  View Profile
                </Link>
                <a
                  href={agent.phoneHref}
                  onClick={() => track("click_to_call", { location: `agent_card_${agent.slug}` })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F3A5F] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
                  {agent.phone}
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#DCE3EC] bg-white p-8 text-center">
          <p className="text-base text-[#4A5560]">
            No advisors matched your search. Try another ZIP code or city, or{" "}
            <Link href="/get-a-quote" className="font-semibold text-[#1F3A5F] underline">
              start a quote online
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}

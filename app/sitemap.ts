import type { MetadataRoute } from "next";
import { getAgents, getAllArticles, getProducts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/get-a-quote",
    "/life-insurance",
    "/research",
    "/tools/coverage-calculator",
    "/tools/compare",
    "/guide",
    "/about",
    "/reviews",
    "/faq",
    "/contact",
    "/existing-clients",
    "/privacy",
    "/terms",
    "/disclosures",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
  }));

  const productRoutes = getProducts().map((p) => ({
    url: `${baseUrl}/life-insurance/${p.slug}`,
    lastModified: now,
  }));

  const articleRoutes = getAllArticles().map((a) => ({
    url: `${baseUrl}/research/${a.slug}`,
    lastModified: new Date(a.reviewedOn),
  }));

  const agents = getAgents();
  const stateSet = new Set<string>();
  const citySet = new Set<string>();
  const agentRoutes: MetadataRoute.Sitemap = [];

  for (const a of agents) {
    if (!stateSet.has(a.stateSlug)) {
      stateSet.add(a.stateSlug);
      agentRoutes.push({ url: `${baseUrl}/agents/${a.stateSlug}`, lastModified: now });
    }
    const cityKey = `${a.stateSlug}/${a.citySlug}`;
    if (!citySet.has(cityKey)) {
      citySet.add(cityKey);
      agentRoutes.push({ url: `${baseUrl}/agents/${cityKey}`, lastModified: now });
    }
    agentRoutes.push({
      url: `${baseUrl}/agents/${a.stateSlug}/${a.citySlug}/${a.slug}`,
      lastModified: now,
    });
  }

  return [...staticRoutes, ...productRoutes, ...articleRoutes, ...agentRoutes];
}

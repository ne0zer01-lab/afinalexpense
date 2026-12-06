import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type {
  AdvisorConfig,
  AgentProfile,
  ArticleFull,
  ArticleMeta,
  FaqItem,
  ProductInfo,
  ReviewItem,
  SiteConfig,
} from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Controls whether items marked `isSample: true` are displayed.
 * Set SHOW_SAMPLE_CONTENT=false in production once real data is populated.
 */
export function showSampleContent(): boolean {
  const envVal = process.env.SHOW_SAMPLE_CONTENT ?? process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT;
  if (envVal === "false" || envVal === "0") {
    return false;
  }
  return true;
}

function readJsonFile<T>(filename: string): T {
  const filePath = path.join(CONTENT_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as T;
}

export function getSiteConfig(): SiteConfig {
  return readJsonFile<SiteConfig>("site.json");
}

export function getAdvisorConfig(): AdvisorConfig {
  return readJsonFile<AdvisorConfig>("advisor.json");
}

export function getProducts(): ProductInfo[] {
  return readJsonFile<ProductInfo[]>("products.json");
}

export function getProductBySlug(slug: string): ProductInfo | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function getReviews(): ReviewItem[] {
  const all = readJsonFile<ReviewItem[]>("reviews.json");
  if (!showSampleContent()) {
    return all.filter((r) => !r.isSample);
  }
  return all;
}

export function getReviewSummary(): { average: number; count: number; hasRealReviews: boolean } {
  const reviews = getReviews();
  const realReviews = reviews.filter((r) => !r.isSample);
  if (reviews.length === 0) {
    return { average: 0, count: 0, hasRealReviews: false };
  }
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return {
    average: Number((sum / reviews.length).toFixed(1)),
    count: reviews.length,
    hasRealReviews: realReviews.length > 0,
  };
}

export function getAgents(): AgentProfile[] {
  const all = readJsonFile<AgentProfile[]>("agents.json");
  if (!showSampleContent()) {
    return all.filter((a) => !a.isSample);
  }
  return all;
}

export function getAgentsByState(stateSlug: string): AgentProfile[] {
  return getAgents().filter((a) => a.stateSlug.toLowerCase() === stateSlug.toLowerCase());
}

export function getAgentsByCity(stateSlug: string, citySlug: string): AgentProfile[] {
  return getAgents().filter(
    (a) =>
      a.stateSlug.toLowerCase() === stateSlug.toLowerCase() &&
      a.citySlug.toLowerCase() === citySlug.toLowerCase()
  );
}

export function getAgentByParams(
  stateSlug: string,
  citySlug: string,
  agentSlug: string
): AgentProfile | undefined {
  return getAgents().find(
    (a) =>
      a.stateSlug.toLowerCase() === stateSlug.toLowerCase() &&
      a.citySlug.toLowerCase() === citySlug.toLowerCase() &&
      a.slug.toLowerCase() === agentSlug.toLowerCase()
  );
}

export function getFaqs(): FaqItem[] {
  return readJsonFile<FaqItem[]>("faq.json");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function getAllArticles(): ArticleMeta[] {
  const articlesDir = path.join(CONTENT_DIR, "articles");
  if (!fs.existsSync(articlesDir)) return [];

  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  const articles = files.map((file) => {
    const raw = fs.readFileSync(path.join(articlesDir, file), "utf8");
    const { data } = matter(raw);
    return {
      title: String(data.title ?? ""),
      slug: String(data.slug ?? file.replace(/\.mdx?$/, "")),
      description: String(data.description ?? ""),
      topic: String(data.topic ?? "Basics"),
      reviewedOn: String(data.reviewedOn ?? "2026-11-01"),
      readingTime: String(data.readingTime ?? "5 min read"),
      status: String(data.status ?? "DRAFT - NEEDS LICENSED REVIEW"),
      keyTakeaway: String(data.keyTakeaway ?? ""),
    };
  });

  return articles.sort((a, b) => (a.reviewedOn < b.reviewedOn ? 1 : -1));
}

export function getArticleBySlug(slug: string): ArticleFull | undefined {
  const articlesDir = path.join(CONTENT_DIR, "articles");
  if (!fs.existsSync(articlesDir)) return undefined;

  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(articlesDir, file), "utf8");
    const { data, content } = matter(raw);
    const fileSlug = String(data.slug ?? file.replace(/\.mdx?$/, ""));
    if (fileSlug === slug) {
      const headings: { id: string; text: string; level: number }[] = [];
      const renderer = new marked.Renderer();
      renderer.heading = ({ text, depth }) => {
        const id = slugifyHeading(text);
        if (depth === 2 || depth === 3) {
          headings.push({ id, text, level: depth });
        }
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      };

      const html = marked.parse(content, { renderer, async: false }) as string;

      return {
        title: String(data.title ?? ""),
        slug: fileSlug,
        description: String(data.description ?? ""),
        topic: String(data.topic ?? "Basics"),
        reviewedOn: String(data.reviewedOn ?? "2026-11-01"),
        readingTime: String(data.readingTime ?? "5 min read"),
        status: String(data.status ?? "DRAFT - NEEDS LICENSED REVIEW"),
        keyTakeaway: String(data.keyTakeaway ?? ""),
        content,
        html,
        headings,
      };
    }
  }
  return undefined;
}

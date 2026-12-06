import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdvisorConfig, getSiteConfig } from "@/lib/content";
import type { ReviewItem } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function isAuthorized(req: NextRequest): boolean {
  const requiredKey = process.env.ADMIN_ACCESS_KEY;
  if (!requiredKey) return true; // Open in local dev when ADMIN_ACCESS_KEY is not set
  const provided = req.headers.get("x-admin-key") || req.nextUrl.searchParams.get("key");
  return provided === requiredKey;
}

const adminPayloadSchema = z.object({
  site: z.object({
    agencyName: z.string().trim().min(1),
    tagline: z.string().trim().min(1),
    phone: z.string().trim().min(1),
    email: z.string().trim().email(),
    bookingUrl: z.string().trim().optional().default(""),
    yearFounded: z.number().int().min(1900).max(2100),
    carriersCount: z.number().int().min(1).max(500),
    languages: z.array(z.string().trim().min(1)),
    licensedStates: z.array(z.string().trim().min(2).max(2)),
    licenses: z.array(
      z.object({
        state: z.string().trim().min(2).max(2),
        licenseNumber: z.string().trim().min(1),
        isSample: z.boolean().default(false),
      })
    ),
    address: z.object({
      line1: z.string().trim().min(1),
      line2: z.string().trim().optional().default(""),
      city: z.string().trim().min(1),
      state: z.string().trim().min(1),
      zip: z.string().trim().min(5),
      landmarkDirections: z.string().trim().optional().default(""),
      directionsUrl: z.string().trim().optional().default(""),
    }),
    hours: z.object({
      regular: z.string().trim().min(1),
      extended: z.string().trim().optional().default(""),
    }),
    claimUrl: z.string().trim().optional().default("#claim-support"),
    billingUrl: z.string().trim().optional().default("#billing-portal"),
  }),
  advisor: z.object({
    name: z.string().trim().min(1),
    title: z.string().trim().min(1),
    credentials: z.string().trim().optional().default(""),
    yearsExperience: z.number().int().min(0).max(80),
    photo: z.string().trim().min(1),
    shortBio: z.string().trim().min(1),
    personalLine: z.string().trim().optional().default(""),
    communityInvolvement: z.array(z.string().trim().min(1)),
    isSample: z.boolean().default(false),
  }),
  reviews: z.array(
    z.object({
      id: z.string().trim().min(1),
      firstName: z.string().trim().min(1),
      lastInitial: z.string().trim().min(1).max(2),
      date: z.string().trim().min(1),
      rating: z.number().int().min(1).max(5),
      text: z.string().trim().min(1),
      source: z.string().trim().min(1),
      product: z.string().trim().optional().default("Life Insurance"),
      isSample: z.boolean().default(false),
    })
  ),
});

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const site = getSiteConfig();
  const advisor = getAdvisorConfig();
  const rawReviews = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, "reviews.json"), "utf8")
  ) as ReviewItem[];

  return NextResponse.json({
    site,
    advisor,
    reviews: rawReviews,
    envStatus: {
      emailConfigured: Boolean(
        (process.env.SMTP_USER && process.env.SMTP_PASS) || process.env.RESEND_API_KEY
      ),
      ga4Configured: Boolean(process.env.NEXT_PUBLIC_GA4_ID),
      sampleContentHidden:
        process.env.SHOW_SAMPLE_CONTENT === "false" ||
        process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "false",
      adminKeyProtected: Boolean(process.env.ADMIN_ACCESS_KEY),
    },
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = adminPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const currentSite = getSiteConfig();
    const currentAdvisor = getAdvisorConfig();
    const { site: s, advisor: a, reviews } = parsed.data;

    const digits = s.phone.replace(/\D/g, "");
    const phoneHref = digits.length === 10 ? `tel:+1${digits}` : `tel:+${digits}`;

    const updatedSite = {
      ...currentSite,
      agencyName: s.agencyName,
      tagline: s.tagline,
      city: s.address.city,
      state: s.address.state,
      stateAbbr: s.licensedStates[0] || currentSite.stateAbbr,
      phone: s.phone,
      phoneHref,
      email: s.email,
      bookingUrl: s.bookingUrl || currentSite.bookingUrl,
      yearFounded: s.yearFounded,
      carriersCount: s.carriersCount,
      languages: s.languages,
      licensedStates: s.licensedStates,
      licenses: s.licenses,
      address: {
        ...currentSite.address,
        ...s.address,
        directionsUrl:
          s.address.directionsUrl ||
          `https://maps.google.com/?q=${encodeURIComponent(
            `${s.address.line1} ${s.address.line2} ${s.address.city} ${s.address.state} ${s.address.zip}`
          )}`,
      },
      hours: s.hours,
      existingClientLinks: currentSite.existingClientLinks.map((item, idx) => {
        if (idx === 0) return { ...item, href: s.claimUrl || "#claim-support", isSample: !s.claimUrl.startsWith("http") };
        if (idx === 1) return { ...item, href: s.billingUrl || "#billing-portal", isSample: !s.billingUrl.startsWith("http") };
        return item;
      }),
      isSample: false,
    };

    const updatedAdvisor = {
      ...currentAdvisor,
      name: a.name,
      title: a.title,
      credentials: a.credentials,
      yearsExperience: a.yearsExperience,
      photo: a.photo,
      photoAlt: `${a.name} — ${a.title}`,
      shortBio: a.shortBio,
      personalLine: a.personalLine,
      communityInvolvement: a.communityInvolvement,
      languages: s.languages,
      licensedStates: s.licensedStates,
      isSample: a.isSample,
    };

    fs.writeFileSync(
      path.join(CONTENT_DIR, "site.json"),
      JSON.stringify(updatedSite, null, 2),
      "utf8"
    );
    fs.writeFileSync(
      path.join(CONTENT_DIR, "advisor.json"),
      JSON.stringify(updatedAdvisor, null, 2),
      "utf8"
    );
    fs.writeFileSync(
      path.join(CONTENT_DIR, "reviews.json"),
      JSON.stringify(reviews, null, 2),
      "utf8"
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin API] Save error:", err);
    return NextResponse.json({ error: "Failed to save content files" }, { status: 500 });
  }
}

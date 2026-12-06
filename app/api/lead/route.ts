import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { getSiteConfig } from "@/lib/content";

const leadSchema = z.object({
  source: z.enum(["quote", "guide", "calculator", "contact", "existing-client"]).default("quote"),
  coverageType: z.string().optional(),
  zip: z.string().optional(),
  ageRange: z.string().optional(),
  dob: z.string().optional(),
  sex: z.string().optional(),
  tobacco: z.string().optional(),
  healthTier: z.string().optional(),
  coverageAmount: z.union([z.number(), z.string()]).optional(),
  termLength: z.string().optional(),
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().max(80).optional().default(""),
  phone: z.string().trim().max(30).optional().default(""),
  email: z.string().trim().email("Valid email is required"),
  preferredContact: z.string().optional(),
  preferredTime: z.string().optional(),
  preferredAgent: z.string().optional(),
  message: z.string().max(2000).optional(),
  calculatorSummary: z.string().max(1000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Consent is required before submitting.",
  }),
  honeypot: z.string().max(0).optional(),
});

// Simple in-memory sliding-window rate limiter (per IP)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 15;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function formatLeadEmailText(lead: Record<string, unknown>): string {
  const lines = [
    `New ${String(lead.source).toUpperCase()} Lead — John William Brokerage`,
    `Received: ${lead.receivedAt}`,
    `Lead ID: ${lead.id}`,
    "",
    `Name: ${lead.firstName} ${lead.lastName || ""}`.trim(),
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "Not provided"}`,
    lead.zip ? `ZIP: ${lead.zip}` : null,
    lead.preferredContact ? `Preferred Contact: ${lead.preferredContact}` : null,
    lead.preferredTime ? `Preferred Time: ${lead.preferredTime}` : null,
    lead.preferredAgent ? `Requested Advisor: ${lead.preferredAgent}` : null,
    "",
    lead.coverageType ? `Coverage Type: ${lead.coverageType}` : null,
    lead.coverageAmount ? `Coverage Amount: $${Number(lead.coverageAmount).toLocaleString()}` : null,
    lead.termLength ? `Term Length: ${lead.termLength}` : null,
    lead.ageRange ? `Age Range: ${lead.ageRange}` : null,
    lead.sex ? `Sex: ${lead.sex}` : null,
    lead.tobacco ? `Tobacco Use: ${lead.tobacco}` : null,
    lead.healthTier ? `Overall Health: ${lead.healthTier}` : null,
    lead.calculatorSummary ? `Calculator Summary: ${lead.calculatorSummary}` : null,
    lead.message ? `Message: ${lead.message}` : null,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

async function sendLeadEmail(lead: Record<string, unknown>, recipientEmail: string): Promise<void> {
  const subject = `[New ${String(lead.source).toUpperCase()} Lead] ${lead.firstName} ${lead.lastName || ""}`.trim();
  const text = formatLeadEmailText(lead);

  // Option 1: SMTP / Gmail via Nodemailer
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"John William Brokerage Leads" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: String(lead.email),
      subject,
      text,
    });
    return;
  }

  // Option 2: Resend API if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "leads@resend.dev",
        to: [recipientEmail],
        reply_to: String(lead.email),
        subject,
        text,
      }),
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes or call our office." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Silent drop if honeypot is filled
    if (typeof body?.honeypot === "string" && body.honeypot.length > 0) {
      return NextResponse.json({ ok: true, id: "filtered" }, { status: 200 });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      receivedAt: new Date().toISOString(),
      ...parsed.data,
    };

    // Persist to local JSON file in dev/node environments
    try {
      const dataDir = path.join(process.cwd(), "data");
      const leadsFile = path.join(dataDir, "leads.json");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      let existing: unknown[] = [];
      if (fs.existsSync(leadsFile)) {
        const raw = fs.readFileSync(leadsFile, "utf8");
        existing = JSON.parse(raw) as unknown[];
      }
      existing.push(leadRecord);
      fs.writeFileSync(leadsFile, JSON.stringify(existing, null, 2), "utf8");
    } catch (storageErr) {
      console.warn("[Lead API] Local file storage skipped:", storageErr);
    }

    // Email lead directly to the owner (defaults to site.json email: johnwilliamgroup@gmail.com)
    const site = getSiteConfig();
    const recipientEmail = process.env.LEAD_EMAIL_TO || site.email;
    if (recipientEmail) {
      try {
        await sendLeadEmail(leadRecord, recipientEmail);
      } catch (emailErr) {
        console.error("[Lead API] Email delivery failed:", emailErr);
      }
    }

    // Optional webhook forward (Zapier, CRM, AgencyBloc, etc.)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadRecord),
        });
      } catch (webhookErr) {
        console.error("[Lead API] Webhook forward failed:", webhookErr);
      }
    }

    return NextResponse.json({ ok: true, id: leadRecord.id }, { status: 201 });
  } catch (err) {
    console.error("[Lead API] Error:", err);
    return NextResponse.json({ error: "Unable to process request" }, { status: 500 });
  }
}

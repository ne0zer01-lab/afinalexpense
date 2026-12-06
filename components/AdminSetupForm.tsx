"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Plus, Save, Trash2, Upload, AlertCircle } from "lucide-react";
import type { AdvisorConfig, ReviewItem, SiteConfig } from "@/lib/types";

interface EnvStatus {
  emailConfigured: boolean;
  ga4Configured: boolean;
  sampleContentHidden: boolean;
  adminKeyProtected: boolean;
}

export function AdminSetupForm() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [adminKey, setAdminKey] = useState("");
  const [needsKey, setNeedsKey] = useState(false);

  const [envStatus, setEnvStatus] = useState<EnvStatus | null>(null);

  // Site fields
  const [agencyName, setAgencyName] = useState("");
  const [tagline, setTagline] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [bookingUrl, setBookingUrl] = useState("");
  const [yearFounded, setYearFounded] = useState(2022);
  const [carriersCount, setCarriersCount] = useState(14);
  const [languagesText, setLanguagesText] = useState("English");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [zip, setZip] = useState("");
  const [landmarkDirections, setLandmarkDirections] = useState("");
  const [regularHours, setRegularHours] = useState("");
  const [extendedHours, setExtendedHours] = useState("");
  const [licenses, setLicenses] = useState<{ state: string; licenseNumber: string; isSample: boolean }[]>([]);
  const [claimUrl, setClaimUrl] = useState("");
  const [billingUrl, setBillingUrl] = useState("");

  // Advisor fields
  const [advisorName, setAdvisorName] = useState("");
  const [advisorTitle, setAdvisorTitle] = useState("");
  const [advisorCredentials, setAdvisorCredentials] = useState("");
  const [advisorYears, setAdvisorYears] = useState(1);
  const [advisorPhoto, setAdvisorPhoto] = useState("/images/advisor-placeholder.svg");
  const [advisorBio, setAdvisorBio] = useState("");
  const [advisorPersonalLine, setAdvisorPersonalLine] = useState("");
  const [communityText, setCommunityText] = useState("");
  const [advisorIsSample, setAdvisorIsSample] = useState(false);

  // Reviews
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  async function loadData(keyHeader = "") {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/content", {
        headers: keyHeader ? { "x-admin-key": keyHeader } : {},
      });
      if (res.status === 401) {
        setNeedsKey(true);
        setLoading(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to load");
      const data = (await res.json()) as {
        site: SiteConfig;
        advisor: AdvisorConfig;
        reviews: ReviewItem[];
        envStatus: EnvStatus;
      };

      setNeedsKey(false);
      setEnvStatus(data.envStatus);

      const s = data.site;
      setAgencyName(s.agencyName);
      setTagline(s.tagline);
      setPhone(s.phone);
      setEmail(s.email);
      setBookingUrl(s.bookingUrl || "");
      setYearFounded(s.yearFounded);
      setCarriersCount(s.carriersCount);
      setLanguagesText(s.languages.join(", "));
      setLine1(s.address.line1);
      setLine2(s.address.line2);
      setCity(s.address.city);
      setStateName(s.address.state);
      setZip(s.address.zip);
      setLandmarkDirections(s.address.landmarkDirections);
      setRegularHours(s.hours.regular);
      setExtendedHours(s.hours.extended);
      setLicenses(s.licenses);
      setClaimUrl(s.existingClientLinks[0]?.href || "");
      setBillingUrl(s.existingClientLinks[1]?.href || "");

      const a = data.advisor;
      setAdvisorName(a.name);
      setAdvisorTitle(a.title);
      setAdvisorCredentials(a.credentials);
      setAdvisorYears(a.yearsExperience);
      setAdvisorPhoto(a.photo);
      setAdvisorBio(a.shortBio);
      setAdvisorPersonalLine(a.personalLine);
      setCommunityText(a.communityInvolvement.join("\n"));
      setAdvisorIsSample(a.isSample);

      setReviews(data.reviews);
    } catch {
      setStatusMsg({ type: "err", text: "Could not load existing content." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>, kind: "headshot" | "guide-pdf") {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", kind);

    setStatusMsg(null);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      headers: adminKey ? { "x-admin-key": adminKey } : {},
      body: fd,
    });
    const body = await res.json();
    if (!res.ok) {
      setStatusMsg({ type: "err", text: body.error || "Upload failed" });
      return;
    }
    if (kind === "headshot") {
      setAdvisorPhoto(body.path);
      setStatusMsg({ type: "ok", text: `Uploaded headshot to ${body.path}. Click Save below.` });
    } else {
      setStatusMsg({ type: "ok", text: `Uploaded Buyer's Guide PDF to ${body.path}.` });
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const languages = languagesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const licensedStates = Array.from(
      new Set(licenses.map((l) => l.state.trim().toUpperCase()).filter((s) => s.length === 2))
    );

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(adminKey ? { "x-admin-key": adminKey } : {}),
        },
        body: JSON.stringify({
          site: {
            agencyName,
            tagline,
            phone,
            email,
            bookingUrl,
            yearFounded: Number(yearFounded),
            carriersCount: Number(carriersCount),
            languages: languages.length ? languages : ["English"],
            licensedStates: licensedStates.length ? licensedStates : ["TX"],
            licenses: licenses.map((l) => ({
              state: l.state.toUpperCase(),
              licenseNumber: l.licenseNumber,
              isSample: false,
            })),
            address: {
              line1,
              line2,
              city,
              state: stateName,
              zip,
              landmarkDirections,
            },
            hours: {
              regular: regularHours,
              extended: extendedHours,
            },
            claimUrl,
            billingUrl,
          },
          advisor: {
            name: advisorName,
            title: advisorTitle,
            credentials: advisorCredentials,
            yearsExperience: Number(advisorYears),
            photo: advisorPhoto,
            shortBio: advisorBio,
            personalLine: advisorPersonalLine,
            communityInvolvement: communityText
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean),
            isSample: advisorIsSample,
          },
          reviews,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Save failed");
      }

      setStatusMsg({
        type: "ok",
        text: "Saved! All changes are now live on the website.",
      });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Could not save changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-[#DCE3EC] bg-white p-8 text-sm text-[#4A5560]">
        Loading setup form...
      </div>
    );
  }

  if (needsKey) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">Admin Key Required</h2>
        <p className="mt-1 text-sm text-[#4A5560]">
          Enter your <code>ADMIN_ACCESS_KEY</code> to unlock the onboarding form.
        </p>
        <div className="mt-4 flex gap-2">
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Admin key"
            className="flex-1 rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => loadData(adminKey)}
            className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold"
          >
            Unlock
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Environment & Integration Readiness */}
      {envStatus && (
        <section className="rounded-xl border border-[#DCE3EC] bg-[#E8EEF5] p-5">
          <h2 className="font-heading text-lg font-bold text-[#1F3A5F]">
            Integration Status (from <code>.env.local</code>)
          </h2>
          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-white p-3">
              <p className="font-semibold text-[#1F3A5F]">Email Lead Delivery</p>
              <p className="text-xs text-[#4A5560]">
                {envStatus.emailConfigured
                  ? "Configured (SMTP or Resend)"
                  : "Not set — add SMTP_USER & SMTP_PASS in .env.local"}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="font-semibold text-[#1F3A5F]">Sample Data Mode</p>
              <p className="text-xs text-[#4A5560]">
                {envStatus.sampleContentHidden
                  ? "Hidden (SHOW_SAMPLE_CONTENT=false)"
                  : "Visible — set SHOW_SAMPLE_CONTENT=false before launch"}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="font-semibold text-[#1F3A5F]">Google Analytics (GA4)</p>
              <p className="text-xs text-[#4A5560]">
                {envStatus.ga4Configured ? "Configured" : "Optional — set NEXT_PUBLIC_GA4_ID"}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="font-semibold text-[#1F3A5F]">Admin Form Lock</p>
              <p className="text-xs text-[#4A5560]">
                {envStatus.adminKeyProtected
                  ? "Protected by ADMIN_ACCESS_KEY"
                  : "Open (set ADMIN_ACCESS_KEY before deploying)"}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 1. Business & Contact Info */}
      <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
          1. Business &amp; Contact Details
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Agency Name</label>
            <input
              type="text"
              required
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Tagline</label>
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Office Phone</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Lead Notification Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Calendar Booking Link (Calendly, etc.)
            </label>
            <input
              type="url"
              value={bookingUrl}
              onChange={(e) => setBookingUrl(e.target.value)}
              placeholder="https://calendly.com/your-link"
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Languages Spoken (comma-separated)
            </label>
            <input
              type="text"
              value={languagesText}
              onChange={(e) => setLanguagesText(e.target.value)}
              placeholder="English, Spanish"
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Year Founded</label>
            <input
              type="number"
              value={yearFounded}
              onChange={(e) => setYearFounded(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Number of Carriers Represented
            </label>
            <input
              type="number"
              value={carriersCount}
              onChange={(e) => setCarriersCount(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-4 border-t border-[#F3F5F7] pt-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">Address Line 1</label>
            <input
              type="text"
              required
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Unit / Suite</label>
            <input
              type="text"
              value={line2}
              onChange={(e) => setLine2(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">City</label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">State</label>
            <input
              type="text"
              required
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">ZIP Code</label>
            <input
              type="text"
              required
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Landmark Directions
            </label>
            <input
              type="text"
              value={landmarkDirections}
              onChange={(e) => setLandmarkDirections(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">Regular Hours</label>
            <input
              type="text"
              required
              value={regularHours}
              onChange={(e) => setRegularHours(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Extended Hours</label>
            <input
              type="text"
              value={extendedHours}
              onChange={(e) => setExtendedHours(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
        </div>
      </section>

      {/* 2. State Licenses */}
      <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">2. State Licenses</h2>
            <p className="text-xs text-[#4A5560]">
              Enter each state abbreviation (e.g., TX) and his real state insurance license number.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setLicenses((prev) => [...prev, { state: "TX", licenseNumber: "", isSample: false }])
            }
            className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" /> Add State
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {licenses.map((lic, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <input
                type="text"
                maxLength={2}
                value={lic.state}
                onChange={(e) => {
                  const next = [...licenses];
                  next[idx] = { ...lic, state: e.target.value.toUpperCase() };
                  setLicenses(next);
                }}
                placeholder="TX"
                className="w-20 rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm font-semibold uppercase text-[#1F3A5F]"
              />
              <input
                type="text"
                value={lic.licenseNumber}
                onChange={(e) => {
                  const next = [...licenses];
                  next[idx] = { ...lic, licenseNumber: e.target.value };
                  setLicenses(next);
                }}
                placeholder="License # (e.g. 1234567)"
                className="flex-1 rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
              />
              <button
                type="button"
                aria-label="Remove license"
                onClick={() => setLicenses((prev) => prev.filter((_, i) => i !== idx))}
                className="rounded-lg border border-[#DCE3EC] p-2 text-[#4A5560] hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Owner / Advisor Profile */}
      <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
          3. Owner / Advisor Profile
        </h2>
        <p className="mt-1 text-xs text-[#4A5560]">
          Fill in his real name, bio, and upload his headshot. (Note: the homepage &ldquo;Meet Your
          Advisor&rdquo; card is currently commented out until you&apos;re ready to display it.)
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Full Name</label>
            <input
              type="text"
              required
              value={advisorName}
              onChange={(e) => {
                setAdvisorName(e.target.value);
                setAdvisorIsSample(false);
              }}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">Title</label>
            <input
              type="text"
              required
              value={advisorTitle}
              onChange={(e) => setAdvisorTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Credentials / Designations
            </label>
            <input
              type="text"
              value={advisorCredentials}
              onChange={(e) => setAdvisorCredentials(e.target.value)}
              placeholder="Licensed Life & Health Broker"
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Years of Experience
            </label>
            <input
              type="number"
              value={advisorYears}
              onChange={(e) => setAdvisorYears(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Headshot Photo (current: <code>{advisorPhoto}</code>)
            </label>
            <label className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] px-4 py-2 text-xs font-semibold text-[#1F3A5F] hover:bg-[#E8EEF5]">
              <Upload className="h-4 w-4 text-[#B8923A]" />
              Upload Headshot (JPG / PNG / WebP)
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => handleFileUpload(e, "headshot")}
              />
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">Short Bio</label>
            <textarea
              rows={3}
              value={advisorBio}
              onChange={(e) => setAdvisorBio(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Personal Line (hobbies / family / local connection)
            </label>
            <input
              type="text"
              value={advisorPersonalLine}
              onChange={(e) => setAdvisorPersonalLine(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Community Involvement (one item per line)
            </label>
            <textarea
              rows={3}
              value={communityText}
              onChange={(e) => setCommunityText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
        </div>
      </section>

      {/* 4. Client Reviews */}
      <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">4. Client Reviews</h2>
            <p className="text-xs text-[#4A5560]">
              Remove sample reviews and add real, verified client reviews.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setReviews((prev) => prev.filter((r) => !r.isSample))}
              className="rounded-lg border border-[#DCE3EC] px-3 py-1.5 text-xs font-semibold text-[#4A5560] hover:bg-[#F3F5F7]"
            >
              Remove Sample Reviews
            </button>
            <button
              type="button"
              onClick={() =>
                setReviews((prev) => [
                  ...prev,
                  {
                    id: `rev-${Date.now()}`,
                    firstName: "",
                    lastInitial: "",
                    date: "2026-12-01",
                    rating: 5,
                    text: "",
                    source: "Google",
                    product: "Final Expense",
                    isSample: false,
                  },
                ])
              }
              className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              <Plus className="h-3.5 w-3.5" /> Add Real Review
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {reviews.length === 0 ? (
            <p className="rounded-lg bg-[#F3F5F7] p-4 text-xs text-[#4A5560]">
              No reviews listed. Add a verified client review above whenever ready.
            </p>
          ) : (
            reviews.map((rev, idx) => (
              <div key={rev.id} className="rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] p-4">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="text-xs font-bold text-[#1F3A5F]">
                    Review #{idx + 1} {rev.isSample ? "(SAMPLE)" : "(VERIFIED)"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReviews((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-xs font-semibold text-red-700 hover:underline"
                  >
                    Delete
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                  <input
                    type="text"
                    placeholder="First name"
                    value={rev.firstName}
                    onChange={(e) => {
                      const next = [...reviews];
                      next[idx] = { ...rev, firstName: e.target.value, isSample: false };
                      setReviews(next);
                    }}
                    className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    maxLength={2}
                    placeholder="Last initial"
                    value={rev.lastInitial}
                    onChange={(e) => {
                      const next = [...reviews];
                      next[idx] = { ...rev, lastInitial: e.target.value, isSample: false };
                      setReviews(next);
                    }}
                    className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="YYYY-MM-DD"
                    value={rev.date}
                    onChange={(e) => {
                      const next = [...reviews];
                      next[idx] = { ...rev, date: e.target.value };
                      setReviews(next);
                    }}
                    className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Source (e.g. Google)"
                    value={rev.source}
                    onChange={(e) => {
                      const next = [...reviews];
                      next[idx] = { ...rev, source: e.target.value };
                      setReviews(next);
                    }}
                    className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Review quote..."
                  value={rev.text}
                  onChange={(e) => {
                    const next = [...reviews];
                    next[idx] = { ...rev, text: e.target.value, isSample: false };
                    setReviews(next);
                  }}
                  className="mt-2 w-full rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs"
                />
              </div>
            ))
          )}
        </div>
      </section>

      {/* 5. Existing Client Links & Buyer's Guide PDF */}
      <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-[#1F3A5F]">
          5. Client Portals &amp; Buyer&apos;s Guide PDF
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Claim Support / Portal URL
            </label>
            <input
              type="text"
              value={claimUrl}
              onChange={(e) => setClaimUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Billing / Payment Portal URL
            </label>
            <input
              type="text"
              value={billingUrl}
              onChange={(e) => setBillingUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3 py-2 text-sm text-[#1F3A5F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1F3A5F]">
              Replace Buyer&apos;s Guide PDF (<code>/downloads/life-insurance-buyers-guide.pdf</code>)
            </label>
            <label className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] px-4 py-2 text-xs font-semibold text-[#1F3A5F] hover:bg-[#E8EEF5]">
              <Upload className="h-4 w-4 text-[#B8923A]" />
              Upload Branded PDF Guide
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => handleFileUpload(e, "guide-pdf")}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Save Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE3EC] bg-white p-5 shadow-sm">
        <div className="text-sm">
          {statusMsg?.type === "ok" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-green-800">
              <CheckCircle2 className="h-4 w-4" />
              {statusMsg.text}
            </span>
          )}
          {statusMsg?.type === "err" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
              <AlertCircle className="h-4 w-4" />
              {statusMsg.text}
            </span>
          )}
          {!statusMsg && (
            <span className="text-xs text-[#4A5560]">
              Saving updates <code>/content/site.json</code>, <code>advisor.json</code>, and{" "}
              <code>reviews.json</code> directly.
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold"
        >
          <Save className="h-4 w-4 text-[#B8923A]" />
          {saving ? "Saving..." : "Save All Changes"}
        </button>
      </div>
    </form>
  );
}

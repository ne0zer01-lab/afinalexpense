"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Phone, ShieldCheck } from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { track } from "@/lib/analytics";

const wizardSchema = z.object({
  coverageType: z.string().min(1, "Please choose a coverage type"),
  zip: z.string().regex(/^\d{5}$/, "Please enter a valid 5-digit ZIP code"),
  ageRange: z.string().min(1, "Please select an age range"),
  sex: z.enum(["Female", "Male"], { message: "Please select sex for rate calculation" }),
  tobacco: z.enum(["No", "Yes"], { message: "Please select tobacco use" }),
  healthTier: z.enum(["Excellent", "Good", "Fair"], {
    message: "Please select an overall health tier",
  }),
  coverageAmount: z.number().min(5000).max(2000000),
  termLength: z.string().optional(),
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  preferredContact: z.enum(["Phone", "Text", "Email"]),
  preferredTime: z.enum(["Morning (9am-12pm)", "Afternoon (12pm-5pm)", "Evening (5pm-7pm)"]),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please check the consent box so our licensed advisor can contact you.",
  }),
  honeypot: z.string().optional(),
});

type WizardValues = z.infer<typeof wizardSchema>;

const STORAGE_KEY = "jwb_quote_wizard";
const AMOUNT_PRESETS = [15000, 25000, 100000, 250000, 500000, 1000000];

const COVERAGE_TYPES = [
  { value: "term", label: "Term Life", desc: "10–30 year income or mortgage protection" },
  { value: "whole", label: "Whole Life", desc: "Lifelong coverage with cash value" },
  { value: "universal", label: "Universal Life", desc: "Flexible permanent protection" },
  { value: "final-expense", label: "Final Expense", desc: "$5k–$35k for funeral & final bills" },
  { value: "not-sure", label: "Not sure yet", desc: "Help me compare the best fit" },
];

interface QuoteWizardProps {
  site: SiteConfig;
}

export function QuoteWizard({ site }: QuoteWizardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const preferredAgent = searchParams.get("agent") || "";

  const form = useForm<WizardValues>({
    resolver: zodResolver(wizardSchema),
    defaultValues: {
      coverageType: "term",
      zip: "",
      ageRange: "35-44",
      sex: "Female",
      tobacco: "No",
      healthTier: "Good",
      coverageAmount: 250000,
      termLength: "20 Years",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      preferredContact: "Phone",
      preferredTime: "Afternoon (12pm-5pm)",
      consent: false,
      honeypot: "",
    },
    mode: "onTouched",
  });

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors },
  } = form;

  const values = watch();

  // Restore saved progress + URL params on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<WizardValues>;
        Object.entries(parsed).forEach(([k, v]) => {
          if (v !== undefined && k !== "consent") {
            setValue(k as keyof WizardValues, v as never);
          }
        });
      }
    } catch {
      // Ignore storage errors
    }

    const urlType = searchParams.get("type");
    const urlZip = searchParams.get("zip");
    const urlStep = Number(searchParams.get("step"));

    if (urlType) setValue("coverageType", urlType);
    if (urlZip && /^\d{5}$/.test(urlZip)) setValue("zip", urlZip);
    if (urlStep >= 1 && urlStep <= 4) setStep(urlStep);
  }, [searchParams, setValue]);

  // Autosave progress to sessionStorage
  useEffect(() => {
    try {
      const { consent: _c, honeypot: _h, ...rest } = values;
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
    } catch {
      // Ignore storage errors
    }
  }, [values]);

  // Track step views
  useEffect(() => {
    track("quote_step_view", { step });
  }, [step]);

  async function goNext() {
    let fieldsToValidate: (keyof WizardValues)[] = [];
    if (step === 1) fieldsToValidate = ["coverageType", "zip"];
    if (step === 2) fieldsToValidate = ["ageRange", "sex", "tobacco", "healthTier"];
    if (step === 3) fieldsToValidate = ["coverageAmount"];

    const valid = await trigger(fieldsToValidate);
    if (!valid) return;

    track("quote_step_complete", { step });
    setStep((s) => Math.min(4, s + 1));
  }

  async function onSubmit(data: WizardValues) {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "quote",
          ...data,
          preferredAgent,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Unable to submit quote request");
      }
      track("quote_submit", {
        coverageType: data.coverageType,
        coverageAmount: data.coverageAmount,
      });
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      router.push("/thank-you?type=quote");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Submission error. Please call us.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
      {/* Main Wizard Card */}
      <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-semibold text-[#1F3A5F]">
            <span>Step {step} of 4</span>
            <span>{Math.round((step / 4) * 100)}% complete</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8EEF5]">
            <div
              className="h-full rounded-full bg-[#1F3A5F] transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {preferredAgent && (
          <div className="mb-5 rounded-lg bg-[#E8EEF5] px-4 py-2.5 text-sm text-[#1F3A5F]">
            Requesting a quote with <strong>{preferredAgent}</strong>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("honeypot")}
          />

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
                  What type of coverage are you looking for?
                </h2>
                <p className="mt-1 text-sm text-[#4A5560]">
                  Pick the closest match—we can compare multiple options together.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {COVERAGE_TYPES.map((opt) => {
                  const selected = values.coverageType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setValue("coverageType", opt.value, { shouldValidate: true })}
                      className={`rounded-xl border p-4 text-left transition-colors ${
                        selected
                          ? "border-[#1F3A5F] bg-[#E8EEF5] ring-1 ring-[#1F3A5F]"
                          : "border-[#DCE3EC] bg-white hover:bg-[#F3F5F7]"
                      }`}
                    >
                      <span className="block font-semibold text-[#1F3A5F]">{opt.label}</span>
                      <span className="mt-1 block text-xs text-[#4A5560]">{opt.desc}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="wizard-zip" className="block text-sm font-semibold text-[#1F3A5F]">
                  Your ZIP code
                </label>
                <input
                  id="wizard-zip"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="79705"
                  {...register("zip")}
                  className="mt-1.5 w-full max-w-xs rounded-lg border border-[#DCE3EC] px-4 py-3 text-base text-[#1F3A5F]"
                />
                {errors.zip && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.zip.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
                  A few quick rating details
                </h2>
                <p className="mt-1 text-sm text-[#4A5560]">
                  No SSN or medical records required. This helps narrow down carrier eligibility.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="wizard-age" className="block text-sm font-semibold text-[#1F3A5F]">
                    Age range
                  </label>
                  <select
                    id="wizard-age"
                    {...register("ageRange")}
                    className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-3 text-sm text-[#1F3A5F]"
                  >
                    <option value="18-34">18–34</option>
                    <option value="35-44">35–44</option>
                    <option value="45-54">45–54</option>
                    <option value="55-64">55–64</option>
                    <option value="65-74">65–74</option>
                    <option value="75-85">75–85</option>
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#1F3A5F]">Sex</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(["Female", "Male"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setValue("sex", s, { shouldValidate: true })}
                        className={`rounded-lg border py-3 text-sm font-semibold ${
                          values.sex === s
                            ? "border-[#1F3A5F] bg-[#E8EEF5] text-[#1F3A5F]"
                            : "border-[#DCE3EC] bg-white text-[#4A5560]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#1F3A5F]">
                    Tobacco / nicotine use (past 12 mos)?
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(["No", "Yes"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setValue("tobacco", t, { shouldValidate: true })}
                        className={`rounded-lg border py-3 text-sm font-semibold ${
                          values.tobacco === t
                            ? "border-[#1F3A5F] bg-[#E8EEF5] text-[#1F3A5F]"
                            : "border-[#DCE3EC] bg-white text-[#4A5560]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#1F3A5F]">
                    Overall health
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {(["Excellent", "Good", "Fair"] as const).map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setValue("healthTier", h, { shouldValidate: true })}
                        className={`rounded-lg border py-3 text-sm font-semibold ${
                          values.healthTier === h
                            ? "border-[#1F3A5F] bg-[#E8EEF5] text-[#1F3A5F]"
                            : "border-[#DCE3EC] bg-white text-[#4A5560]"
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
                  How much coverage are you considering?
                </h2>
                <p className="mt-1 text-sm text-[#4A5560]">
                  Choose a preset or slide to your target amount.
                </p>
              </div>

              <div className="rounded-xl bg-[#F3F5F7] p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5560]">
                  Selected Coverage Amount
                </p>
                <p className="mt-1 font-heading text-3xl font-bold text-[#1F3A5F]">
                  ${values.coverageAmount.toLocaleString()}
                </p>
                <input
                  type="range"
                  aria-label="Coverage amount"
                  min={5000}
                  max={1500000}
                  step={5000}
                  value={values.coverageAmount}
                  onChange={(e) => setValue("coverageAmount", Number(e.target.value))}
                  className="mt-4 w-full accent-[#1F3A5F]"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {AMOUNT_PRESETS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setValue("coverageAmount", amt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        values.coverageAmount === amt
                          ? "border-[#1F3A5F] bg-[#1F3A5F] text-white"
                          : "border-[#DCE3EC] bg-white text-[#1F3A5F]"
                      }`}
                    >
                      ${amt >= 1000000 ? `${amt / 1000000}M` : `${amt / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>

              {(values.coverageType === "term" || values.coverageType === "not-sure") && (
                <div>
                  <span className="block text-sm font-semibold text-[#1F3A5F]">
                    Preferred term length
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {["10 Years", "15 Years", "20 Years", "30 Years"].map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() => setValue("termLength", len)}
                        className={`rounded-lg border py-2.5 text-sm font-semibold ${
                          values.termLength === len
                            ? "border-[#1F3A5F] bg-[#E8EEF5] text-[#1F3A5F]"
                            : "border-[#DCE3EC] bg-white text-[#4A5560]"
                        }`}
                      >
                        {len}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1F3A5F]">
                  Where should we send your comparison?
                </h2>
                <p className="mt-1 text-sm text-[#4A5560]">
                  A licensed advisor will prepare carrier options and reach out at your preferred time.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-[#1F3A5F]">
                    First name *
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    {...register("firstName")}
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  />
                  {errors.firstName && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-[#1F3A5F]">
                    Last name *
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    {...register("lastName")}
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  />
                  {errors.lastName && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#1F3A5F]">
                    Phone number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    {...register("phone")}
                    placeholder="(806) 555-0199"
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#1F3A5F]">
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="preferredContact" className="block text-sm font-semibold text-[#1F3A5F]">
                    Preferred contact method
                  </label>
                  <select
                    id="preferredContact"
                    {...register("preferredContact")}
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  >
                    <option value="Phone">Phone call</option>
                    <option value="Text">Text message</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-semibold text-[#1F3A5F]">
                    Best time to reach you
                  </label>
                  <select
                    id="preferredTime"
                    {...register("preferredTime")}
                    className="mt-1 w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#1F3A5F]"
                  >
                    <option value="Morning (9am-12pm)">Morning (9am–12pm)</option>
                    <option value="Afternoon (12pm-5pm)">Afternoon (12pm–5pm)</option>
                    <option value="Evening (5pm-7pm)">Evening (5pm–7pm)</option>
                  </select>
                </div>
              </div>

              {/* TCPA Consent Checkbox — unchecked by default */}
              <div className="rounded-lg border border-[#DCE3EC] bg-[#F3F5F7] p-4">
                <label className="flex items-start gap-3 text-xs leading-relaxed text-[#4A5560]">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#DCE3EC] accent-[#1F3A5F]"
                  />
                  <span>
                    I agree to be contacted by a licensed representative at{" "}
                    <strong>{site.agencyName}</strong> by phone, text message, or email regarding
                    life insurance options at the contact details provided above. Consent is not a
                    condition of purchase. View our{" "}
                    <Link href="/privacy" className="font-semibold text-[#1F3A5F] underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                    {errors.consent.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">
                  {submitError}
                </p>
              )}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#F3F5F7] pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                key="wizard-next"
                type="button"
                onClick={goNext}
                className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                key="wizard-submit"
                type="submit"
                disabled={isSubmitting}
                className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Request My Quote Comparison"}
                <CheckCircle2 className="h-4 w-4 text-[#B8923A]" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Persistent Phone & Trust Sidebar */}
      <aside className="space-y-4">
        <div className="rounded-xl border border-[#DCE3EC] bg-[#E8EEF5] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
            Prefer to talk now?
          </p>
          <a
            href={site.phoneHref}
            onClick={() => track("click_to_call", { location: "quote_wizard_sidebar" })}
            className="mt-2 inline-flex items-center gap-2 font-heading text-2xl font-bold text-[#1F3A5F] hover:text-[#2B4C7E]"
          >
            <Phone className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
            {site.phone}
          </a>
          <p className="mt-2 text-sm text-[#4A5560]">
            {site.hours.regular}
            <br />
            {site.hours.extended}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE3EC] bg-white p-6">
          <h3 className="flex items-center gap-2 font-heading text-base font-bold text-[#1F3A5F]">
            <ShieldCheck className="h-5 w-5 text-[#B8923A]" aria-hidden="true" />
            What happens next?
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-[#4A5560]">
            <li>1. We compare {site.carriersCount}+ carriers for your age &amp; goals.</li>
            <li>2. A licensed advisor sends side-by-side options.</li>
            <li>3. You decide—zero obligation or hard sell.</li>
          </ul>
          <p className="mt-4 flex items-center gap-1.5 border-t border-[#F3F5F7] pt-3 text-xs text-[#4A5560]">
            <Lock className="h-3.5 w-3.5 text-[#B8923A]" aria-hidden="true" />
            We never ask for your SSN on this form.
          </p>
          <p className="mt-2 text-[11px] text-[#4A5560]">{site.disclosures.cannotBind}</p>
        </div>
      </aside>
    </div>
  );
}

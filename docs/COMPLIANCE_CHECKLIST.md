# Pre-Launch Compliance Checklist

**Important:** Insurance advertising, licensing, and consumer privacy rules vary by state. Have a **state-licensed insurance professional** and an **attorney** review this entire checklist before publishing to production.

## 1. Sample Content & Reviews
- [ ] Set `SHOW_SAMPLE_CONTENT=false` in production environment variables.
- [ ] Confirm zero sample reviews (`isSample: true`) or sample agents appear in production.
- [ ] Confirm `AggregateRating` JSON-LD on `/reviews` only renders when real, verified reviews exist.

## 2. Required Disclosures & Language
- [ ] Confirm footer and quote wizard display: *"Coverage cannot be bound, changed, or confirmed via the internet. You must speak directly with a licensed representative."*
- [ ] Confirm brokerage status ("not an insurance carrier") and carrier-neutrality disclosures are accurate for your agency agreements.
- [ ] Verify all state license numbers and licensed states in `/content/site.json` and `/disclosures`.
- [ ] Confirm no unsubstantiated superlatives ("lowest rates," "best," "guaranteed approval") appear in any copy.
- [ ] Confirm all example rates on `/life-insurance/*` remain clearly labeled as **illustrative**.

## 3. Forms, TCPA Consent & Privacy
- [ ] Confirm consent checkboxes on `/get-a-quote`, `/guide`, `/contact`, and `/tools/coverage-calculator` are **unchecked by default** and link to `/privacy`.
- [ ] Verify `/privacy`, `/terms`, and `/disclosures` templates have been reviewed and customized by legal counsel.
- [ ] Confirm no sensitive PII (SSN, driver's license, detailed medical records) is requested on web forms.

## 4. Editorial Review
- [ ] Have a licensed advisor review all 8 starter articles in `/content/articles/*.mdx` and update `status` and `reviewedOn`.

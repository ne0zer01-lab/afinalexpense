# Assets & Content To-Do Before Launch

Every placeholder item in the build is listed below so the owner can replace it with verified production assets.

## 1. Branding, Licensing & Contact (`/content/site.json`)
- [ ] Verify `agencyName` ("John William Brokerage" seeded from existing site) and domain (`NEXT_PUBLIC_SITE_URL`)
- [ ] Replace placeholder phone `(432) 555-0142` with production office phone (existing Weebly site listed `(806) 420-9337`)
- [ ] Replace placeholder email `hello@example-brokerage.test` with production email
- [ ] Confirm Midland, TX office address (`1412 Mockingbird Ln, Unit M208, Midland, TX 79705`) and embed real Google Maps iframe or static map image on `/` and `/contact`
- [ ] Replace placeholder state license numbers (`TX-LIC-0000000`, `NM-LIC-0000000`, `OK-LIC-0000000`) and confirm exact `licensedStates` and `carriersCount`
- [ ] Replace `bookingUrl` (`https://calendly.com/placeholder-advisor/15min`) with real scheduling link
- [ ] Configure `existingClientLinks` carrier claim/billing portal URLs

## 2. Advisor Profile & Photography (`/content/advisor.json` & `/public/images/`)
- [ ] Replace `Jordan Rivera` and placeholder credentials (`CLU®, ChFC®`) with the real owner's name, credentials, bio, personal line, and community involvement
- [ ] Replace `/public/images/advisor-placeholder.svg` with a warm, high-resolution headshot of the owner
- [ ] Optional: Add a 60–90 second welcome video on `/about`

## 3. Reviews & Agent Directory (`/content/reviews.json`, `/content/agents.json`)
- [ ] Replace or remove the 4 sample reviews (`isSample: true`) with real verified client reviews (`isSample: false`)
- [ ] Replace or remove the 6 sample agents (`isSample: true`) with real licensed agents
- [ ] Set `SHOW_SAMPLE_CONTENT=false` in production environment variables
- [ ] Update "Leave a Review" link on `/reviews` to your real Google Business Profile / Facebook review URL

## 4. Lead Magnet & Integrations
- [ ] Replace `/public/downloads/life-insurance-buyers-guide.pdf` with the designed branded PDF guide
- [ ] Replace `/public/images/guide-cover-placeholder.svg` with the real PDF cover image
- [ ] Set `LEAD_WEBHOOK_URL` (Zapier, AgencyBloc, or CRM) and `NEXT_PUBLIC_GA4_ID` in production env vars
- [ ] Have a licensed advisor review all 8 starter articles in `/content/articles/` (currently marked `DRAFT - NEEDS LICENSED REVIEW`)

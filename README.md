# John William Brokerage — Life Insurance Research & Lead-Gen Website

An independent life insurance and final expense research + lead-generation website built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Project Structure

- `/app` — Next.js App Router pages, API routes (`/api/lead`), `sitemap.ts`, `robots.ts`
- `/components` — Reusable UI components (`Header`, `Footer`, `QuoteWizard`, `CoverageCalculator`, etc.)
- `/content` — All editable business data, products, reviews, sample agents, FAQs, and 8 MDX research articles
- `/lib` — Content loaders (`content.ts`), TypeScript interfaces (`types.ts`), analytics helper (`analytics.ts`)
- `/docs` — Content guide, assets checklist, analytics spec, compliance checklist, and assumptions

## Environment Variables

| Variable | Purpose |
|---|---|
| `SHOW_SAMPLE_CONTENT` | Set to `false` in production to hide `isSample: true` reviews and agents |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (e.g., `https://yourdomain.com`) |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 Measurement ID (loaded only after cookie consent) |
| `LEAD_WEBHOOK_URL` | Optional webhook URL (Zapier, CRM, AgencyBloc) for `/api/lead` submissions |

## Deployment

Deploy directly to Vercel or any Node.js 20+ host. Remember to complete `/docs/ASSETS_TODO.md` and `/docs/COMPLIANCE_CHECKLIST.md` and set `SHOW_SAMPLE_CONTENT=false` before going live.

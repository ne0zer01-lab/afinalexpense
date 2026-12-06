# Analytics & Conversion Tracking

All client-side tracking flows through `track(event, params)` in `/lib/analytics.ts`.

## Consent Gating
- GA4 (`NEXT_PUBLIC_GA4_ID`) and `track()` **only execute after the user clicks "Accept Analytics"** in `ConsentBanner`.
- Preference is stored in `localStorage` under `jwb_analytics_consent`.

## Tracked Events

| Event | Trigger | Key Parameters |
|---|---|---|
| `cta_click` | Clicking primary quote CTA buttons | `location` |
| `click_to_call` | Clicking any `tel:` phone link | `location` |
| `get_directions_click` | Clicking "Get Directions" links | `location` |
| `quote_step_view` | Viewing step 1–4 of `/get-a-quote` | `step` |
| `quote_step_complete` | Completing a step (incl. Hero mini-form) | `step`, `source`, `coverageType` |
| `quote_submit` | Submitting step 4 of `/get-a-quote` | `coverageType`, `coverageAmount` |
| `guide_submit` | Submitting `/guide` PDF download form | `hasPhone` |
| `calculator_complete` | Calculating coverage on `/tools/coverage-calculator` | `lowRange`, `highRange`, `yearsToReplace` |
| `agent_search` | Searching by ZIP or name in header/directory | `query`, `source` |
| `faq_expand` | Expanding an accordion item on `/faq` | `id`, `question` |

## Recommended Conversion Funnel
1. Home (`/`) — `cta_click` or `quote_step_complete` (step 1)
2. Wizard Step 1 → Step 2 → Step 3 → Step 4 (`quote_step_view`)
3. Form submission (`quote_submit`)
4. Confirmation page (`/thank-you`)

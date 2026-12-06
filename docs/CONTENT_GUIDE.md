# Content Guide

All website copy, business details, products, reviews, agents, FAQs, and articles live in `/content`. You can update them without editing React components.

## `/content/site.json`
- `agencyName`, `tagline`, `city`, `state`, `stateAbbr`: Agency branding and primary location.
- `phone`, `phoneHref`, `email`: Click-to-call and contact details.
- `address`: `line1`, `line2`, `city`, `state`, `zip`, `landmarkDirections`, `directionsUrl`.
- `hours`: `regular` and `extended` ("Evenings and weekends by appointment").
- `languages`, `yearFounded`, `carriersCount`, `licensedStates`, `licenses`: Trust bar & footer licensing.
- `bookingUrl`: External scheduling link (e.g., Calendly).
- `existingClientLinks`: Carrier claim/billing portal shortcuts for `/existing-clients`.
- `disclosures`: Required regulatory lines (`cannotBind`, `notACarrier`, `carrierNeutral`).

## `/content/advisor.json`
- `name`, `title`, `credentials`, `yearsExperience`, `photo`, `photoAlt`, `personalLine`, `shortBio`, `fullStory[]`, `philosophy[]`, `communityInvolvement[]`, `languages[]`, `licensedStates[]`, `videoPlaceholder`.

## `/content/products.json`
- Array of product objects (`term`, `whole`, `universal`, `final-expense`, `guaranteed-issue`) with `plainDefinition`, `whoItsFor[]`, `pros[]`, `cons[]`, `illustrativeCost`, `faqs[]`, and `relatedArticleSlugs[]`.

## `/content/reviews.json`
- Array of review objects (`firstName`, `lastInitial`, `date`, `rating`, `text`, `source`, `product`, `isSample`).
- Set `isSample: false` only for real, verified reviews. When `SHOW_SAMPLE_CONTENT=false`, any item with `isSample: true` is hidden and excluded from `AggregateRating` schema.

## `/content/agents.json`
- Array of agent profiles used to generate `/agents`, `/agents/[state]`, `/agents/[state]/[city]`, and `/agents/[state]/[city]/[agent]`.
- Keep `isSample: true` on placeholder entries.

## `/content/faq.json`
- Array of `{ id, category, question, answer }` rendered on `/faq` with `FAQPage` JSON-LD.

## `/content/articles/*.mdx`
- Markdown/MDX articles with YAML frontmatter: `title`, `slug`, `description`, `topic`, `reviewedOn`, `readingTime`, `status`, `keyTakeaway`.
- Remove or update `status: "DRAFT - NEEDS LICENSED REVIEW"` after licensed advisor review.

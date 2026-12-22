# Country-Specific Components

This folder contains country-specific components for different markets.

## Structure

```
countries/
  ├── ca/          # Canada-specific components
  │   └── Home.tsx # Canada home page
  ├── uk/          # UK / EU components
  │   └── Home.tsx
  ├── au/          # Australia components
  │   └── Home.tsx
  └── eu/          # Europe components
      └── Home.tsx
```

## How It Works

- **Default components** are in `/src/components/` (e.g., `heroSection/`, `homePagePricingPlans/`)
- **Country-specific components** are in `/src/components/countries/{country-code}/`
- Each country has its own `Home.tsx` that composes the page using shared or country-specific components
- Routes like `/en-ca` use the Canada-specific Home component

## Adding a New Country

1. Create a new folder: `/src/components/countries/{country-code}/`
2. Create `Home.tsx` that imports and composes components
3. Add routes in `/app/{locale}/` (e.g., `/app/en-uk/`)
4. Update middleware to detect and redirect to the new locale

## Current Countries

- **CA (Canada)**: `/en-ca` routes → uses `countries/ca/Home.tsx`
- **UK**: `/en-gb` routes → uses `countries/uk/Home.tsx`
- **Europe (41 countries, every European country except the UK, Russia and Belarus)**: `/en-ie`, `/en-de`, `/en-fr`, `/en-it`, `/en-no`, `/en-ch` and so on → all served by the single `app/[country]` folder, using `countries/eu/Home.tsx` with EUR checkouts.
  The list lives in `EU_TREES` (`src/utils/locale.ts`); adding a country there adds its pages, hreflang tag, and sitemap entries. Visitors are never redirected by IP for these trees; the footer country selector links between them.
  `/en-eu` and `/eu` redirect to `/en-ie` (`en-EU` is not a valid hreflang region).
- **Gulf (6 countries)**: `/en-ae`, `/en-sa`, `/en-qa`, `/en-kw`, `/en-bh`, `/en-om` are entries in the same `EU_TREES` list, so they use the same `app/[country]` pages, hreflang cluster and sitemap as Europe.
- **AU (Australia)**: `/en-au` routes → uses `countries/au/Home.tsx` (priced in USD, shown as US$)
- **Default (US)**: `/` routes → uses `flashFireHome.tsx`


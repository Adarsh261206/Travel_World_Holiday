# Travel World Holidays

Premium travel website for Travel World Holidays — a Mumbai-based inbound and outbound travel house founded in 2014.

The site covers the full business: domestic and international destinations, curated packages with price tables, services, car and coach rentals, current offers, the company story and an enquiry flow.

## Pages

| Route                 | Content                                                                         |
| --------------------- | ------------------------------------------------------------------------------- |
| `/`                   | Hero, live offer, featured destinations and packages, services, why us, clients |
| `/about`              | Company story, founder, vision, mission, values, memberships and registrations  |
| `/destinations`       | Filterable destination directory (India / international)                        |
| `/destinations/$slug` | Destination detail with highlights and related packages                         |
| `/packages`           | Filterable package directory                                                    |
| `/packages/$slug`     | Package detail with inclusions, exclusions, price tiers and enquiry sidebar     |
| `/services`           | Travel, business/MICE and event services                                        |
| `/car-rentals`        | Chauffeur-driven car and coach rentals                                          |
| `/offers`             | Current winter departure (Winter in Kashmir, 12–17 December 2026)               |
| `/contact`            | Contact details, office locations, enquiry form, FAQ                            |

## Stack

- [TanStack Start](https://tanstack.com/start) + TanStack Router
- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Motion, Lenis, Lucide icons

## Run locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
bun run dev       # development server
bun run build     # production build (.output)
bun run start     # run the production server
bun run lint      # eslint
bun run format    # prettier
```

## Notes

- All company content lives in `src/lib/site-data.ts` — contact details, destinations, packages, services, offers and FAQs.
- Package prices are indicative starting prices from the company brochure and are confirmed on enquiry.
- Destination photography is sourced from Unsplash and stored locally in `src/assets/site`.
- The enquiry form opens the visitor's email client with the trip brief prefilled; no backend is required.

## Contact

- Website: https://thetravelworldholidays.in
- Phone: +91 98920 29466
- Email: info@travelworldholidays.com
- Office: First Floor, Office No. PAP-01, Sant Jalaram Bappa Market, Opp. Oswal Super Market, S. L. Road, Mulund (W), Mumbai — 400 080

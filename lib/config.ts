/**
 * RegXtract site configuration.
 *
 * Checkout: Freemius product 49351 / plan 87153 (Sam, 24 Dec 2026) — the
 * same £55 product used on EpicVin Pro; rename it in Freemius if needed.
 * Order-entry emails are sent by /api/order via Gmail SMTP using env vars
 * GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_EMAIL_TO (set them in Vercel —
 * never commit secret values to this repo, it is public).
 * TODO: connect a vehicle-data provider; /check shows a locked preview and
 * never invents vehicle data for a real registration.
 */
export const site = {
  name: "RegXtract",
  domain: "regxtract.com",
  url: "https://regxtract.com",
  tagline: "UK vehicle history checks by registration number",
  email: "support@regxtract.com",
  checkoutUrl: "https://checkout.freemius.com/product/49351/plan/87153/" as string | null,
  reportPrice: "£55",
};

export const plans = [
  {
    id: "preview",
    name: "Free preview",
    price: "£0",
    unit: "per check",
    blurb: "Confirm you've found the right vehicle before you pay anything.",
    features: [
      "Registration format validation",
      "Check categories included in the full report",
      "Sample report access",
      "No account needed",
    ],
    cta: "Start a free preview",
    featured: false,
  },
  {
    id: "full",
    name: "Full report",
    price: "£55" as string | null,
    unit: "one vehicle",
    blurb: "The complete history check for a car you're serious about buying.",
    features: [
      "Outstanding finance & stolen markers",
      "Write-off / salvage history",
      "Mileage discrepancy check",
      "MOT & tax status and history",
      "Plate changes & keeper history",
      "Safety recalls",
      "Downloadable report",
    ],
    cta: "Get the full report",
    featured: true,
  },
  {
    id: "bundle",
    name: "3-check bundle",
    price: null as string | null,
    unit: "three vehicles",
    blurb: "Comparing a shortlist? Check every finalist, not just the favourite.",
    features: [
      "Everything in the full report",
      "Three separate registrations",
      "Use checks when you're ready",
      "Side-by-side shortlist decisions",
    ],
    cta: "Compare three cars",
    featured: false,
  },
];

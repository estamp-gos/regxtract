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
  email: "pdf-report@docukit.site",
  checkoutUrl: "https://checkout.freemius.com/product/49351/plan/87153/" as string | null,
  reportPrice: "£55",
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£55" as string | null,
    unit: "one vehicle",
    blurb: "The complete vehicle details report for your own car — engine, gearbox, make, model and full technical specifications.",
    features: [
      "Engine type — hybrid or electric",
      "Gearbox & transmission",
      "Make & model details",
      "Vehicle weight & number of doors",
      "Fuel type",
      "Available technical specifications",
      "Downloadable report",
    ],
    cta: "Get the full report",
    featured: true,
  },
];

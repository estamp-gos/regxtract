/**
 * RegXtract site configuration.
 *
 * TODO (Sam's decisions before launch):
 * - Set real prices below (currently null = "price confirmed before payment").
 * - Set checkoutUrl once a payment provider/product exists for RegXtract.
 * - Connect a vehicle-data provider; /check currently shows a locked preview
 *   and never invents vehicle data for a real registration.
 */
export const site = {
  name: "RegXtract",
  domain: "regxtract.com",
  url: "https://regxtract.com",
  tagline: "UK vehicle history checks by registration number",
  email: "support@regxtract.com",
  checkoutUrl: null as string | null,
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
    price: null as string | null,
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

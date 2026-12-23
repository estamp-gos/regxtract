import {
  Banknote,
  CalendarCheck,
  CarFront,
  FileWarning,
  Gauge,
  History,
  KeyRound,
  ShieldAlert,
  Siren,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type CheckCategory = {
  title: string;
  blurb: string;
  icon: LucideIcon;
  tone?: "risk" | "warn" | "good";
};

/** Categories the full RegXtract report is designed to cover. */
export const checkCategories: CheckCategory[] = [
  {
    title: "Outstanding finance",
    blurb: "Is there still money owed on the car? A finance marker can mean the lender — not the seller — owns it.",
    icon: Banknote,
    tone: "risk",
  },
  {
    title: "Stolen markers",
    blurb: "Police and insurance stolen records, so you don't buy a car that gets seized after you've paid.",
    icon: Siren,
    tone: "risk",
  },
  {
    title: "Write-off history",
    blurb: "Insurance write-off categories and salvage records that reveal serious past damage.",
    icon: FileWarning,
    tone: "warn",
  },
  {
    title: "Mileage discrepancies",
    blurb: "Recorded mileage over time, flagging clocking and inconsistent readings before you trust the odometer.",
    icon: Gauge,
    tone: "warn",
  },
  {
    title: "MOT history",
    blurb: "Passes, failures, advisories and expiry — a pattern of neglect shows up here first.",
    icon: Wrench,
  },
  {
    title: "Tax & MOT status",
    blurb: "Current tax and MOT status, plus the dates that matter for driving it away legally.",
    icon: CalendarCheck,
    tone: "good",
  },
  {
    title: "Plate changes",
    blurb: "Every registration the vehicle has worn, so a plate swap can't hide its past.",
    icon: History,
  },
  {
    title: "Keeper history",
    blurb: "How many keepers, and how long each kept it — rapid turnover is a question worth asking.",
    icon: KeyRound,
  },
  {
    title: "Vehicle identity",
    blurb: "Make, model, colour, fuel, engine and first-registration details to match against the V5C.",
    icon: CarFront,
    tone: "good",
  },
  {
    title: "Safety recalls",
    blurb: "Outstanding manufacturer recalls that should have been fixed — free — by a dealer.",
    icon: ShieldAlert,
    tone: "warn",
  },
];

export const faqs = [
  {
    q: "What do I need to run a check?",
    a: "Just the vehicle's UK registration number (the number plate). Enter it exactly as it appears on the car — spaces don't matter, we format it for you.",
  },
  {
    q: "What does the full report cover?",
    a: "Finance and stolen markers, write-off history, mileage records, MOT history and status, tax status, plate changes, keeper history, vehicle identity details and safety recalls. See the sample report for the full layout.",
  },
  {
    q: "Is the free preview really free?",
    a: "Yes. The preview validates the registration and shows exactly which checks the full report includes, so you can decide before paying anything. No account is needed for a preview.",
  },
  {
    q: "Should I check a car from a dealer as well as a private seller?",
    a: "Yes. History markers don't care who is selling. A quick check before a deposit protects you either way, and it gives you specific questions to ask about anything it flags.",
  },
  {
    q: "What if the report flags something?",
    a: "A flag isn't always a deal-breaker — an old write-off category or a mileage gap may have an innocent explanation. Use the report to ask the seller for evidence, negotiate the price, or walk away with confidence.",
  },
  {
    q: "Is RegXtract affiliated with the DVLA or HPI?",
    a: "No. RegXtract is an independent service and is not affiliated with the DVLA, HPI Check, or any vehicle manufacturer. Always verify the VIN on the car itself matches the V5C logbook before buying.",
  },
];

import {
  BatteryCharging,
  CarFront,
  ClipboardList,
  Cog,
  Fuel,
  Weight,
  type LucideIcon,
} from "lucide-react";

export type CheckCategory = {
  title: string;
  blurb: string;
  icon: LucideIcon;
  tone?: "risk" | "warn" | "good";
};

/** Details the full RegXtract report is designed to cover. */
export const checkCategories: CheckCategory[] = [
  {
    title: "Engine type — hybrid or electric",
    blurb: "Whether the engine is petrol, diesel, hybrid or fully electric, with the key engine details for your vehicle.",
    icon: BatteryCharging,
    tone: "good",
  },
  {
    title: "Gearbox & transmission",
    blurb: "Manual or automatic, the number of gears, and the transmission type fitted to your vehicle.",
    icon: Cog,
  },
  {
    title: "Make & model details",
    blurb: "The exact make, model and variant recorded for the registration, so you know precisely which vehicle you have.",
    icon: CarFront,
    tone: "good",
  },
  {
    title: "Vehicle weight & number of doors",
    blurb: "The recorded vehicle weight and door count — useful for insurance, towing and everyday practicality.",
    icon: Weight,
  },
  {
    title: "Fuel type",
    blurb: "The fuel your vehicle uses, confirmed from its registration record.",
    icon: Fuel,
  },
  {
    title: "Available technical specifications",
    blurb: "The technical specifications available for your vehicle, gathered into one clear, downloadable report.",
    icon: ClipboardList,
    tone: "good",
  },
];

export const faqs = [
  {
    q: "What do I need to run a check?",
    a: "Just the vehicle's UK registration number (the number plate). Enter it exactly as it appears on the car — spaces don't matter, we format it for you.",
  },
  {
    q: "What does the full report cover?",
    a: "Engine type (hybrid or electric), gearbox and transmission, make and model details, vehicle weight and number of doors, fuel type, and the available technical specifications. See the sample report for the full layout.",
  },
  {
    q: "Is the free preview really free?",
    a: "Yes. The preview validates the registration and shows exactly which checks the full report includes, so you can decide before paying anything. No account is needed for a preview.",
  },
  {
    q: "Who can buy a report?",
    a: "For security and to prevent fraud, only the vehicle's registered owner can buy a report.",
  },
  {
    q: "What if a detail doesn't match my vehicle?",
    a: "Check the registration number was entered correctly first. If a detail still doesn't match your V5C logbook, contact us with your registration and order reference and we'll look into it.",
  },
  {
    q: "Is RegXtract affiliated with the DVLA or HPI?",
    a: "No. RegXtract is an independent service and is not affiliated with the DVLA, HPI Check, or any vehicle manufacturer. Always verify the details against your V5C logbook.",
  },
];

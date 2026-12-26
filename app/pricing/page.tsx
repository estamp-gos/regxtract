import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { plans } from "@/lib/config";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "RegXtract pricing: the full UK vehicle history report for £55 one-time. No subscriptions, no hidden fees.",
};

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Pricing</span>
          <h1>One report. One clear price.</h1>
          <p>
            The complete vehicle history report for £55 one-time. No
            subscription, no hidden fees.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid" style={{ maxWidth: 480, marginInline: "auto" }}>
            {plans.map((plan) => (
              <article className={`card plan${plan.featured ? " featured" : ""}`} key={plan.id}>
                {plan.featured && <span className="plan-tag">One-time payment</span>}
                <h3>{plan.name}</h3>
                {plan.price ? (
                  <p className="price">{plan.price} <small>/ {plan.unit}</small></p>
                ) : (
                  <p className="price price-pending">Price confirmed<br />before payment</p>
                )}
                <p className="blurb">{plan.blurb}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><Check size={18} aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>
                <Link className={`btn ${plan.featured ? "btn-primary" : "btn-ghost"}`} href="/#check">
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>

          <p className="pricing-note">
            <ShieldCheck size={17} aria-hidden="true" style={{ verticalAlign: "-3px", color: "var(--green)" }} />{" "}
            One report with your engine type, gearbox, make, model, weight,
            doors, fuel type and technical specifications — no subscription.
          </p>
          <p className="pricing-note">
            Not sure which you need? <Link href="/sample-report">Read the sample report first</Link> —
            it shows exactly what the full report contains.
          </p>
        </div>
      </section>
    </>
  );
}

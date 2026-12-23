import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { plans } from "@/lib/config";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "RegXtract pricing: start with a free preview, then unlock the full UK vehicle history report. No subscriptions, price confirmed before payment.",
};

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Pricing</span>
          <h1>Start free. Pay only for the full picture.</h1>
          <p>
            One-off checks, no subscription, and the exact price is always
            confirmed before you pay — never after.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {plans.map((plan) => (
              <article className={`card plan${plan.featured ? " featured" : ""}`} key={plan.id}>
                {plan.featured && <span className="plan-tag">Most popular</span>}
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
            A single history check costs a fraction of one hidden problem —
            outstanding finance or a write-off past can cost thousands.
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

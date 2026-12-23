import type { Metadata } from "next";
import { Clock3, Mail } from "lucide-react";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact RegXtract about a vehicle history check or report.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Contact</span>
          <h1>Talk to RegXtract</h1>
          <p>
            Questions about a report, a check that didn't complete, or which
            option suits your shortlist — email is the fastest route.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid-2" style={{ maxWidth: 900 }}>
          <article className="card">
            <div className="icon"><Mail size={24} aria-hidden="true" /></div>
            <h3>Email us</h3>
            <p style={{ marginBottom: 14 }}>
              Include the registration number and, if you have one, your order
              reference so we can find your check quickly.
            </p>
            <a className="btn btn-primary btn-sm" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </article>
          <article className="card">
            <div className="icon"><Clock3 size={24} aria-hidden="true" /></div>
            <h3>Before you buy</h3>
            <p>
              If a report has flagged something and you're deciding whether to
              proceed, send us the registration and the flag you're unsure
              about — we'll explain what it means in plain English.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

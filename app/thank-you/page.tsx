import type { Metadata } from "next";
import { CheckCircle2, Clock3, Mail } from "lucide-react";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Thank you — order confirmed",
  description:
    "Thank you for your RegXtract order. Your vehicle history report will be delivered to your email within 30–60 minutes.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Order confirmed</span>
          <h1>Thank you for your order</h1>
          <p>
            Your payment has been received and your vehicle history report is
            now being prepared.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <article className="card" style={{ textAlign: "center" }}>
            <div className="icon" style={{ margin: "0 auto 16px" }}>
              <CheckCircle2 size={28} aria-hidden="true" />
            </div>
            <h2 style={{ marginBottom: 12 }}>
              Your report will be delivered within 30–60 minutes
            </h2>
            <p style={{ marginBottom: 14 }}>
              Due to heavy traffic, delivery may take a little longer than
              usual. Your report will be sent to the email address you
              provided when placing your order.
            </p>
            <p style={{ marginBottom: 20 }}>
              <Clock3
                size={16}
                aria-hidden="true"
                style={{ verticalAlign: "-3px", marginRight: 6 }}
              />
              Please also check your spam or junk folder if you do not see it
              in your inbox.
            </p>
            <a className="btn btn-primary btn-sm" href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" /> {site.email}
            </a>
          </article>
        </div>
      </section>
    </>
  );
}

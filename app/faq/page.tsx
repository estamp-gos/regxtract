import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/lib/checks";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about RegXtract UK vehicle history checks, the free preview, and what the full report covers.",
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">FAQ</span>
          <h1>Questions, answered</h1>
          <p>Everything buyers usually ask before running their first check.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="faq">
            {faqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 32, color: "var(--muted)" }}>
            Still unsure? <Link href="/contact">Contact us</Link> or{" "}
            <Link href="/sample-report">read the sample report</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

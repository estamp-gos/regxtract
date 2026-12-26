import type { Metadata } from "next";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
          <p>What RegXtract collects, and why.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>What we collect</h2>
          <ul>
            <li>The registration number you enter, to run your check.</li>
            <li>Your email address, if you provide it to receive a report or contact us.</li>
            <li>RegXtract does not store card numbers.</li>
            <li>Basic technical logs needed to run and secure the site.</li>
          </ul>

          <h2>How we use it</h2>
          <ul>
            <li>To generate and deliver the report you asked for.</li>
            <li>To answer support questions about your check.</li>
            <li>To prevent abuse and keep the service secure.</li>
          </ul>
          <p>We do not sell your personal data.</p>

          <h2>Your rights</h2>
          <p>
            You can ask for a copy of the personal data we hold about you, or
            ask us to delete it, by emailing{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

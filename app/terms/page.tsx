import type { Metadata } from "next";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Legal</span>
          <h1>Terms of use</h1>
          <p>How RegXtract reports may be used.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>About RegXtract</h2>
          <p>
            RegXtract ({site.domain}) is an independent vehicle history check
            service. It is not affiliated with the DVLA, HPI Check, or any
            vehicle manufacturer.
          </p>

          <h2>Using a report</h2>
          <ul>
            <li>Reports are provided to help you decide whether to buy a specific vehicle.</li>
            <li>Always verify the VIN on the vehicle itself matches the V5C logbook and the registration you checked.</li>
            <li>A report reflects the vehicle details at the time it was generated.</li>
          </ul>

          <h2>Payments and refunds</h2>
          <p>
            The price of a full report is confirmed before payment. Reports are
            digital products: payment is non-refundable once the report has
            been generated. If a report cannot be generated at all, contact us
            and we will put it right.
          </p>

          <h2>Acceptable use</h2>
          <p>
            Do not use RegXtract to obtain data about vehicles you have no
            legitimate interest in, scrape the service, or resell reports
            without permission.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}

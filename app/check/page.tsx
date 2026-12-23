import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Lock } from "lucide-react";
import PlateForm from "@/components/PlateForm";
import { MiniPlate } from "@/components/SampleReportCard";
import { checkCategories } from "@/lib/checks";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Vehicle check preview",
  description: "Preview the checks included in a full RegXtract vehicle history report.",
  robots: { index: false, follow: false },
};

export default async function CheckPage({
  searchParams,
}: {
  searchParams: Promise<{ reg?: string }>;
}) {
  const { reg: rawReg } = await searchParams;
  const reg = (rawReg ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  const displayReg = reg.length > 4 ? `${reg.slice(0, -3)} ${reg.slice(-3)}` : reg;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Free preview</span>
          <h1>{reg ? <>Your check for <MiniPlate reg={displayReg} /></> : "Check a vehicle"}</h1>
          <p>
            {reg
              ? "Here's exactly what the full report will investigate for this registration. Results unlock with the full report — we never guess or invent vehicle data."
              : "Enter a UK registration number to preview the checks included in the full report."}
          </p>
          {!reg && <PlateForm id="check-reg" />}
        </div>
      </section>

      {reg && (
        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div className="report-card no-sample" style={{ overflow: "hidden" }}>
              <div className="report-head">
                <div>
                  <h3>Full report contents</h3>
                  <p>Locked until the full report is unlocked</p>
                </div>
                <MiniPlate reg={displayReg} />
              </div>
              <ul className="check-list">
                {checkCategories.map(({ title }) => (
                  <li key={title}>
                    <span className="left">{title}</span>
                    <span className="badge badge-lock">
                      <Lock size={13} aria-hidden="true" /> Locked
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: "1.7rem", marginBottom: 12 }}>Unlock the full history</h2>
              <p style={{ color: "var(--muted)", marginBottom: 20 }}>
                The full report replaces every locked row with a clear pass,
                flag or risk result for {displayReg}, plus the detail behind
                it — so you can question the seller with evidence, not
                suspicion.
              </p>
              <div className="notice" style={{ marginBottom: 22 }}>
                <Info size={20} aria-hidden="true" />
                <span>
                  <b>Launch note:</b> live vehicle-data and checkout connections
                  are being finalised. Until they are switched on, this preview
                  shows report contents only and no payment is taken.
                </span>
              </div>
              {site.checkoutUrl ? (
                <a className="btn btn-primary" href={site.checkoutUrl}>
                  Unlock full report <ArrowRight size={17} aria-hidden="true" />
                </a>
              ) : (
                <Link className="btn btn-primary" href="/sample-report">
                  See a full sample report <ArrowRight size={17} aria-hidden="true" />
                </Link>
              )}
              <p style={{ marginTop: 16 }}>
                <Link href="/pricing">Compare report options</Link>
                {" · "}
                <Link href="/#check">Check a different registration</Link>
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

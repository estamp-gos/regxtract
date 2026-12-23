import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import SampleReportCard, { MiniPlate } from "@/components/SampleReportCard";

export const metadata: Metadata = {
  title: "Sample vehicle history report",
  description:
    "See exactly what a RegXtract full report contains — finance, stolen, write-off, mileage, MOT, keeper and recall checks in plain English.",
};

const identity: [string, string][] = [
  ["Registration", "AB12 CDE (sample)"],
  ["Vehicle", "Volkswagen Golf 1.5 TSI Life"],
  ["Year / first registered", "2020 · March 2020"],
  ["Colour", "Atlantic Blue"],
  ["Fuel / gearbox", "Petrol · 6-speed manual"],
  ["Engine", "1,498 cc · 130 bhp"],
  ["CO₂ emissions", "128 g/km"],
  ["Tax status", "Taxed — due 1 March 2027 (sample date)"],
  ["MOT status", "Valid — expires in 8 months (sample)"],
];

const history: [string, string, string][] = [
  ["Outstanding finance", "Clear", "badge-pass"],
  ["Stolen markers (police & insurance)", "Clear", "badge-pass"],
  ["Insurance write-off", "No record", "badge-pass"],
  ["Mileage discrepancies", "1 gap to query", "badge-flag"],
  ["Plate changes", "1 previous plate", "badge-flag"],
  ["Keeper history", "3 keepers", "badge-pass"],
  ["Safety recalls outstanding", "None", "badge-pass"],
  ["Export / scrap markers", "Clear", "badge-pass"],
];

const mot: [string, string, string][] = [
  ["2026", "Pass", "41,208 miles · 1 advisory (tyre wear)"],
  ["2025", "Pass", "33,940 miles · no advisories"],
  ["2024", "Fail, then pass", "25,112 miles · brake pads replaced"],
  ["2023", "Pass", "16,480 miles · no advisories"],
];

export default function SampleReportPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Sample report</span>
          <h1>This is what a full RegXtract report looks like</h1>
          <p>
            A fictional vehicle, shown exactly as your report would be laid
            out — identity first, then every history check with a clear
            result you can act on.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="notice" style={{ marginBottom: 36 }}>
            <Info size={20} aria-hidden="true" />
            <span>
              <b>Sample data:</b> “AB12 CDE” and every detail below are
              fictional and shown only to demonstrate the report layout.
            </span>
          </div>

          <div className="split" style={{ alignItems: "start", marginBottom: 56 }}>
            <SampleReportCard cta={false} />
            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: 14 }}>How to read your report</h2>
              <ul className="tick-list">
                <li><span><span className="badge badge-pass">Clear</span> <b style={{ display: "inline" }}>No marker found</b><span> — nothing recorded against the vehicle for that check.</span></span></li>
                <li><span><span className="badge badge-flag">Flag</span> <b style={{ display: "inline" }}>Worth a question</b><span> — something in the history deserves an explanation or evidence from the seller.</span></span></li>
                <li><span><span className="badge badge-risk">Risk</span> <b style={{ display: "inline" }}>Serious marker</b><span> — finance, stolen or write-off records that should stop or reshape the deal.</span></span></li>
              </ul>
              <p style={{ color: "var(--muted)", marginTop: 20 }}>
                The overall score summarises the checks at a glance, but the
                detail underneath is what you take to the seller.
              </p>
            </div>
          </div>

          <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>
            Vehicle identity <MiniPlate reg="AB12 CDE" />
          </h2>
          <div className="table-wrap" style={{ marginBottom: 48 }}>
            <table className="table">
              <tbody>
                {identity.map(([label, value]) => (
                  <tr key={label}><td>{label}</td><td>{value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>History checks</h2>
          <div className="table-wrap" style={{ marginBottom: 48 }}>
            <table className="table">
              <thead><tr><th>Check</th><th>Result</th></tr></thead>
              <tbody>
                {history.map(([label, result, tone]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td><span className={`badge ${tone}`}>{result}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>MOT history (sample)</h2>
          <div className="table-wrap" style={{ marginBottom: 48 }}>
            <table className="table">
              <thead><tr><th>Year</th><th>Result</th><th>Detail</th></tr></thead>
              <tbody>
                {mot.map(([year, result, detail]) => (
                  <tr key={year}><td>{year}</td><td>{result}</td><td>{detail}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "1.7rem", marginBottom: 12 }}>Now check the car you're actually buying</h2>
            <p style={{ color: "var(--muted)", marginBottom: 24 }}>Start with the free preview — no account needed.</p>
            <Link className="btn btn-primary" href="/#check">
              Check a registration <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import SampleReportCard, { MiniPlate } from "@/components/SampleReportCard";

export const metadata: Metadata = {
  title: "Sample vehicle history report",
  description:
    "See exactly what a RegXtract full report contains — engine type, gearbox, make, model, weight, doors, fuel type and technical specifications in plain English.",
};

const identity: [string, string][] = [
  ["Registration", "AB12 CDE (sample)"],
  ["Vehicle", "Volkswagen Golf 1.5 TSI Life"],
  ["Year / first registered", "2020 · March 2020"],
  ["Colour", "Atlantic Blue"],
  ["Fuel / gearbox", "Petrol · 6-speed manual"],
  ["Engine", "1,498 cc · 130 bhp"],
  ["CO₂ emissions", "128 g/km"],
  ["Vehicle weight", "1,320 kg (sample)"],
  ["Number of doors", "5"],
];

const history: [string, string, string][] = [
  ["Engine type — hybrid or electric", "Petrol engine", "badge-pass"],
  ["Gearbox & transmission", "6-speed manual", "badge-pass"],
  ["Make & model details", "VW Golf 1.5 TSI", "badge-pass"],
  ["Vehicle weight & number of doors", "1,320 kg · 5 doors", "badge-pass"],
  ["Fuel type", "Petrol", "badge-pass"],
  ["Available technical specifications", "Full spec included", "badge-pass"],
];

const specs: [string, string, string][] = [
  ["Engine", "1,498 cc", "130 bhp · turbocharged petrol (sample)"],
  ["Gearbox", "6-speed manual", "Front-wheel drive (sample)"],
  ["Weight", "1,320 kg", "5 doors · hatchback (sample)"],
  ["Emissions", "128 g/km CO₂", "Euro 6 (sample)"],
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
            out — identity first, then engine, gearbox, make, model, weight,
            doors, fuel type and technical specifications.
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
                <li><span><span className="badge badge-pass">Confirmed</span> <b style={{ display: "inline" }}>Detail recorded</b><span> — the detail recorded for the vehicle, shown in plain English.</span></span></li>
                <li><span><span className="badge badge-flag">Check</span> <b style={{ display: "inline" }}>Worth verifying</b><span> — compare it against your V5C logbook and contact us if it doesn't match.</span></span></li>
              </ul>
              <p style={{ color: "var(--muted)", marginTop: 20 }}>
                The summary card shows the key details at a glance, and the
                tables underneath hold the full specification.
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

          <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>Report details</h2>
          <div className="table-wrap" style={{ marginBottom: 48 }}>
            <table className="table">
              <thead><tr><th>Detail</th><th>Result</th></tr></thead>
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

          <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>Technical specifications (sample)</h2>
          <div className="table-wrap" style={{ marginBottom: 48 }}>
            <table className="table">
              <thead><tr><th>Area</th><th>Specification</th><th>Detail</th></tr></thead>
              <tbody>
                {specs.map(([year, result, detail]) => (
                  <tr key={year}><td>{year}</td><td>{result}</td><td>{detail}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "1.7rem", marginBottom: 12 }}>Now get the report for your own car</h2>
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

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const rows = [
  { label: "Engine type — hybrid or electric", badge: "Petrol engine", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Gearbox & transmission", badge: "6-speed manual", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Make & model details", badge: "VW Golf 1.5 TSI", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Vehicle weight & number of doors", badge: "5 doors", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Fuel type", badge: "Petrol", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Available technical specifications", badge: "Full spec included", tone: "badge-pass", icon: CheckCircle2 },
];

export function MiniPlate({ reg }: { reg: string }) {
  return (
    <span className="mini-plate" aria-label={`Registration ${reg}`}>
      <i>UK</i>
      <b>{reg}</b>
    </span>
  );
}

/** Fictional sample — clearly labelled, never real vehicle data. */
export default function SampleReportCard({ cta = true }: { cta?: boolean }) {
  return (
    <div className="report-card" aria-label="Sample RegXtract report preview">
      <div className="report-head">
        <div>
          <h3>Volkswagen Golf 1.5 TSI</h3>
          <p>2020 · Petrol · Manual · Sample vehicle</p>
        </div>
        <MiniPlate reg="AB12 CDE" />
      </div>

      <div className="score-row">
        <div className="score-ring" aria-hidden="true">
          <div>
            <span>
              <b>86</b>
              <br />
              <small>Score</small>
            </span>
          </div>
        </div>
        <div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: 4 }}>Full vehicle details</h3>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
            Engine, gearbox, make and model, weight, doors, fuel type and
            technical specifications — all in one report.
          </p>
        </div>
      </div>

      <ul className="check-list">
        {rows.map(({ label, badge, tone, icon: Icon }) => (
          <li key={label}>
            <span className="left">
              <Icon
                size={20}
                aria-hidden="true"
                color={tone === "badge-flag" ? "var(--amber)" : "var(--green)"}
              />
              {label}
            </span>
            <span className={`badge ${tone}`}>{badge}</span>
          </li>
        ))}
      </ul>

      {cta && (
        <div className="report-foot">
          <p>This is a fictional sample report.</p>
          <Link className="btn btn-ghost btn-sm" href="/sample-report">
            View full sample <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

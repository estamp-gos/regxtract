import Link from "next/link";
import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";

const rows = [
  { label: "Outstanding finance", badge: "Clear", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Stolen markers", badge: "Clear", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Write-off history", badge: "Clear", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Mileage records", badge: "1 gap to query", tone: "badge-flag", icon: TriangleAlert },
  { label: "MOT history", badge: "Valid · 8 months left", tone: "badge-pass", icon: CheckCircle2 },
  { label: "Keeper history", badge: "3 keepers", tone: "badge-pass", icon: CheckCircle2 },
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
          <h3 style={{ fontSize: "1.1rem", marginBottom: 4 }}>Mostly clean history</h3>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
            No finance, stolen or write-off markers. One mileage gap worth
            asking the seller about before you buy.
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

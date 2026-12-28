"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Download, LoaderCircle, Mail } from "lucide-react";
import { site } from "@/lib/config";
import { MiniPlate } from "./SampleReportCard";

/**
 * Auto report download on the thank-you page, mirroring the EpicVin Pro
 * flow: the order saved by OrderModal (localStorage "regxtractOrder")
 * is sent to the report API, which generates the PDF with RegXtract
 * branding (brandName: "RegXtract") and the download starts automatically.
 */
const REPORT_API_BASE = "https://www.epicvinpro.store";

type Order = {
  reg: string;
  model: string;
  year: string;
  email: string;
  enrichment?: Record<string, unknown>;
  pdfDownloadNotifiedAt?: string;
};

type Status = "idle" | "working" | "done" | "error" | "missing";

export default function ReportDownload() {
  const [order, setOrder] = useState<Order | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedRef = useRef(false);

  async function generate(current: Order) {
    setStatus("working");
    setMessage("Preparing your report…");
    try {
      let enrichment = current.enrichment;
      if (!enrichment) {
        const lookupRes = await fetch(`${REPORT_API_BASE}/api/lookup-vehicle`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            registration: current.reg,
            plate: current.reg,
            year: current.year,
            vehicleModel: current.model,
            carModel: current.model,
          }),
        });
        const lookupData = await lookupRes.json().catch(() => null);
        if (!lookupRes.ok || !lookupData?.success) {
          throw new Error(lookupData?.message || "Vehicle lookup failed. Please try again.");
        }
        enrichment = lookupData.data;
        const saved = { ...current, enrichment };
        setOrder(saved);
        try {
          localStorage.setItem("regxtractOrder", JSON.stringify(saved));
        } catch {
          /* ignore */
        }
      }

      setMessage("Generating your PDF report…");
      const pdfRes = await fetch(`${REPORT_API_BASE}/api/generate-report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plate: current.reg,
          registration: current.reg,
          year: current.year,
          carModel: current.model,
          vehicleModel: current.model,
          formCarModel: current.model,
          formYear: current.year,
          brandName: "RegXtract",
          enrichment,
          reportData: enrichment,
        }),
      });
      if (!pdfRes.ok) {
        const err = await pdfRes.json().catch(() => null);
        throw new Error(err?.message || "Could not generate your PDF. Please try again.");
      }

      const blob = await pdfRes.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeId = current.reg.replace(/[^\w\d-]+/gi, "").slice(0, 32) || "vehicle";
      a.download = `RegXtract-Report-${safeId}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Notify Sam by email that the customer downloaded the PDF (once).
      if (!current.pdfDownloadNotifiedAt) {
        try {
          const notifyRes = await fetch(`${REPORT_API_BASE}/api/notify-download`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: current.email,
              plate: current.reg,
              carModel: current.model,
              vehicleModel: current.model,
              vehicleType: current.year,
              brandName: "RegXtract",
            }),
          });
          const notifyData = await notifyRes.json().catch(() => null);
          if (notifyRes.ok && notifyData?.success) {
            const saved = {
              ...current,
              enrichment,
              pdfDownloadNotifiedAt: new Date().toISOString(),
            };
            setOrder(saved);
            try {
              localStorage.setItem("regxtractOrder", JSON.stringify(saved));
            } catch {
              /* ignore */
            }
          }
        } catch {
          /* notification is best-effort */
        }
      }

      setStatus("done");
      setMessage("Download started. If nothing happened, tap the button below.");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong generating your report. Please try again."
      );
    }
  }

  useEffect(() => {
    let parsed: Order | null = null;
    try {
      const raw = localStorage.getItem("regxtractOrder");
      if (raw) parsed = JSON.parse(raw) as Order;
    } catch {
      parsed = null;
    }
    if (!parsed?.reg) {
      setStatus("missing");
      return;
    }
    setOrder(parsed);
    if (!startedRef.current) {
      startedRef.current = true;
      const timer = setTimeout(() => generate(parsed as Order), 1000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "missing") {
    return (
      <article className="card" style={{ textAlign: "center" }}>
        <div className="icon" style={{ margin: "0 auto 16px" }}>
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h2 style={{ marginBottom: 12 }}>Your report is being prepared</h2>
        <p style={{ marginBottom: 14 }}>
          Your report will be delivered to your email within 30–60 minutes.
          Due to heavy traffic, delivery may take a little longer than usual.
          Please also check your spam or junk folder.
        </p>
        <a className="btn btn-primary btn-sm" href={`mailto:${site.email}`}>
          <Mail size={16} aria-hidden="true" /> {site.email}
        </a>
      </article>
    );
  }

  return (
    <article className="card" style={{ textAlign: "center" }}>
      <div className="icon" style={{ margin: "0 auto 16px" }}>
        <CheckCircle2 size={28} aria-hidden="true" />
      </div>
      <h2 style={{ marginBottom: 12 }}>Your report is ready</h2>
      {order && (
        <p style={{ marginBottom: 14 }}>
          <MiniPlate reg={order.reg} />{" "}
          <span style={{ color: "var(--muted)" }}>
            {order.model} · {order.year}
          </span>
        </p>
      )}
      <p style={{ marginBottom: 20 }} aria-live="polite">
        {status === "working" && (
          <LoaderCircle
            size={16}
            aria-hidden="true"
            style={{ verticalAlign: "-3px", marginRight: 6 }}
          />
        )}
        {message || "Your PDF report will download automatically in a moment."}
      </p>
      <button
        className="btn btn-primary"
        type="button"
        disabled={status === "working" || !order}
        onClick={() => order && generate(order)}
      >
        <Download size={17} aria-hidden="true" />{" "}
        {status === "working" ? "Generating PDF…" : "Download PDF Report"}
      </button>
      <p style={{ marginTop: 18, color: "var(--muted)", fontSize: "0.95rem" }}>
        A copy will also be sent to {order?.email || "your email"} within
        30–60 minutes. Please check your spam or junk folder too.
      </p>
    </article>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, LoaderCircle, Lock, ShoppingCart, X } from "lucide-react";
import { site } from "@/lib/config";
import { MiniPlate } from "./SampleReportCard";

/**
 * Order details modal shown after a registration is entered.
 * Buy Now first emails the entry (REG + form) via /api/order, then
 * redirects to the Freemius checkout in lib/config.ts.
 */
export default function OrderModal({
  reg,
  onClose,
}: {
  reg: string;
  onClose: () => void;
}) {
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const displayReg = reg.length > 4 ? `${reg.slice(0, -3)} ${reg.slice(-3)}` : reg;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    firstFieldRef.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function buyNow(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;

    const yearNumber = Number(year);
    if (!model.trim()) return setError("Enter the vehicle model, e.g. Volkswagen Golf.");
    if (!/^\d{4}$/.test(year) || yearNumber < 1900 || yearNumber > currentYear + 1) {
      return setError(`Enter a valid model year, e.g. ${currentYear - 4}.`);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setError("Enter a valid email address — your report will be sent there.");
    }
    if (!agreed) return setError("Please tick the box to confirm you accept the non-refundable policy.");

    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reg: displayReg,
          model: model.trim(),
          year,
          email: email.trim(),
          agreed,
        }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "We could not submit your details. Please try again.");
      }
      // Save the order so the thank-you page can auto-download the report.
      try {
        localStorage.setItem(
          "regxtractOrder",
          JSON.stringify({
            reg: displayReg,
            model: model.trim(),
            year,
            email: email.trim(),
          })
        );
      } catch {
        /* ignore */
      }
      // Entry email sent — now go to payment.
      if (site.checkoutUrl) {
        window.location.href = site.checkoutUrl;
        return;
      }
      setSubmitting(false);
      setError("Checkout is not available right now. Please try again later.");
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error ? err.message : "We could not submit your details. Please try again.");
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close">
          <X size={20} aria-hidden="true" />
        </button>

        <span className="eyebrow">Full vehicle report</span>
        <h2 id="order-modal-title">Almost there — confirm the vehicle</h2>
        <p className="modal-sub">
          You're checking <MiniPlate reg={displayReg} />. Add the vehicle
          details below so we can match the report to the right car.
        </p>

        <form onSubmit={buyNow} noValidate>
          <div className="field">
            <label htmlFor="order-model">Vehicle Model</label>
            <input
              id="order-model"
              ref={firstFieldRef}
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g. Volkswagen Golf"
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="order-year">Model Year</label>
            <input
              id="order-year"
              type="number"
              inputMode="numeric"
              min={1900}
              max={currentYear + 1}
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder={`e.g. ${currentYear - 4}`}
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="order-email">Enter Your Email</label>
            <input
              id="order-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <small>Your report will be sent to this email address.</small>
          </div>

          <label className="checkbox-row" htmlFor="order-agree">
            <input
              id="order-agree"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I understand this is a digital vehicle report and payment is{" "}
              <b>non-refundable</b> once the report has been generated.
            </span>
          </label>

          {error && (
            <p className="plate-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" /> {error}
            </p>
          )}
          <button className="btn btn-primary modal-buy" type="submit" disabled={submitting}>
            {submitting ? (
              <><LoaderCircle size={20} aria-hidden="true" className="spin" /> Submitting…</>
            ) : (
              <><ShoppingCart size={20} aria-hidden="true" /> Buy Now — {site.reportPrice}</>
            )}
          </button>
          <p className="modal-secure">
            <Lock size={14} aria-hidden="true" /> Secure checkout via Freemius · One-time payment
          </p>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { AlertCircle, Search } from "lucide-react";
import OrderModal from "./OrderModal";

/** Loose UK registration validation: current, prefix, suffix and dateless styles. */
export function normaliseReg(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function isPlausibleReg(reg: string) {
  if (reg.length < 2 || reg.length > 8) return false;
  if (!/[A-Z]/.test(reg) || !/[0-9]/.test(reg)) return false;
  return /^[A-Z0-9]+$/.test(reg);
}

export default function PlateForm({
  id = "reg",
  buttonLabel = "Check this car",
  note = "Confirm the vehicle details next — price is confirmed before payment.",
}: {
  id?: string;
  buttonLabel?: string;
  note?: string;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [modalReg, setModalReg] = useState<string | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const reg = normaliseReg(value);
    if (!isPlausibleReg(reg)) {
      setError("Enter a valid UK registration, e.g. AB12 CDE.");
      return;
    }
    setError("");
    setModalReg(reg);
  }

  return (
    <>
    <form className="plate-form" onSubmit={submit} noValidate>
      <label className="plate-label" htmlFor={id}>
        Enter the registration number
      </label>
      <div className="plate-row">
        <div className="plate">
          <span className="plate-gb" aria-hidden="true">
            <svg width="18" height="12" viewBox="0 0 60 40" aria-hidden="true">
              <rect width="60" height="40" fill="#012169" />
              <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
              <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
              <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
              <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8" />
            </svg>
            UK
          </span>
          <input
            id={id}
            name="reg"
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
            placeholder="AB12 CDE"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={9}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </div>
        <button className="btn btn-primary plate-btn" type="submit">
          <Search size={20} aria-hidden="true" />
          {buttonLabel}
        </button>
      </div>
      {error ? (
        <p className="plate-error" id={`${id}-error`} role="alert">
          <AlertCircle size={18} aria-hidden="true" /> {error}
        </p>
      ) : (
        <p className="plate-note">{note}</p>
      )}
    </form>
    {modalReg && <OrderModal reg={modalReg} onClose={() => setModalReg(null)} />}
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ScanSearch, X } from "lucide-react";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="RegXtract home">
      <span className="logo-mark">
        <ScanSearch size={24} aria-hidden="true" />
      </span>
      <span>
        <span className="logo-word">
          Reg<span className="x">X</span>tract
        </span>
        <span className="logo-sub">UK Car Checks</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <b>Buying a used car?</b> Check its history before you pay a deposit.
          </span>
          <span>regxtract.com</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Logo />
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
            <Link href="/#what-we-check" onClick={close}>What we check</Link>
            <Link href="/sample-report" onClick={close}>Sample report</Link>
            <Link href="/pricing" onClick={close}>Pricing</Link>
            <Link href="/faq" onClick={close}>FAQ</Link>
            <Link href="/contact" onClick={close}>Contact</Link>
            <Link className="btn btn-primary btn-sm" href="/#check" onClick={close}>
              Check a car
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

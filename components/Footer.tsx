import Link from "next/link";
import { Logo } from "./Header";
import { site } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              Independent UK vehicle history checks by registration number — so
              the car's past can't surprise you after you've paid for it.
            </p>
          </div>
          <div>
            <h4>Checks</h4>
            <ul>
              <li><Link href="/#check">Check a car</Link></li>
              <li><Link href="/#what-we-check">What we check</Link></li>
              <li><Link href="/sample-report">Sample report</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link href="/terms">Terms of use</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} RegXtract · {site.domain}</span>
          <span>
            RegXtract is an independent service and is not affiliated with the
            DVLA, HPI Check, or any vehicle manufacturer. Report data is
            provided for guidance when buying a vehicle; always verify the VIN
            on the vehicle matches the V5C logbook.
          </span>
        </div>
      </div>
    </footer>
  );
}

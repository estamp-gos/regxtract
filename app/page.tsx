import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Eye,
  FileSearch,
  Lock,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import PlateForm from "@/components/PlateForm";
import SampleReportCard from "@/components/SampleReportCard";
import { checkCategories, faqs } from "@/lib/checks";
import { plans } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" id="check">
        <div className="wrap">
          <div>
            <span className="eyebrow">
              <ShieldCheck size={15} aria-hidden="true" /> UK vehicle history checks
            </span>
            <h1>
              Know your car&apos;s <span className="hl">full history</span>.
            </h1>
            <p className="hero-lede">
              A shiny advert can't tell you about outstanding finance, a
              write-off past, or clocked mileage. Enter the registration number
              and RegXtract extracts the history that matters.{" "}
              <strong>
                For security and to prevent fraud, only the vehicle&apos;s
                registered owner can buy a report.
              </strong>
            </p>

            <PlateForm id="hero-reg" />

            <div className="hero-points">
              <span><Check size={18} aria-hidden="true" /> Sample report available</span>
              <span><Timer size={18} aria-hidden="true" /> Report in minutes</span>
              <span><Lock size={18} aria-hidden="true" /> No account needed</span>
            </div>
          </div>

          <SampleReportCard />
        </div>
      </section>

      {/* ---------- Strip ---------- */}
      <section className="strip" aria-label="What a RegXtract report covers">
        <div className="wrap">
          <div className="stat"><b>{checkCategories.length} check areas</b><span>Finance, stolen, write-off, mileage &amp; more</span></div>
          <div className="stat"><b>1 registration</b><span>That's all you need to start</span></div>
          <div className="stat"><b>£55 one-time</b><span>Complete report, no subscription</span></div>
          <div className="stat"><b>Plain English</b><span>Clear pass / flag results, no jargon</span></div>
        </div>
      </section>

      {/* ---------- What we check ---------- */}
      <section className="section" id="what-we-check">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow"><FileSearch size={15} aria-hidden="true" /> What we check</span>
            <h2>The red flags a test drive won't show you</h2>
            <p>
              Every full report works through the same core checks used by
              careful buyers across the UK — presented as a clear pass, flag,
              or risk result for each one.
            </p>
          </div>
          <div className="grid grid-4">
            {checkCategories.slice(0, 8).map(({ title, blurb, icon: Icon, tone }) => (
              <article className={`card${tone ? ` ${tone}` : ""}`} key={title}>
                <div className="icon"><Icon size={24} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{blurb}</p>
              </article>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 32 }}>
            <Link className="btn btn-ghost" href="/sample-report">
              See every check in the sample report <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section section-alt" id="how-it-works">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow"><Sparkles size={15} aria-hidden="true" /> How it works</span>
            <h2>Three steps between you and a safer purchase</h2>
          </div>
          <div className="grid grid-3">
            <article className="card step">
              <div className="step-num">1</div>
              <h3>Enter the registration</h3>
              <p>
                Type the number plate exactly as it appears on the car. The
                free preview confirms the format and shows what the full
                report will cover.
              </p>
            </article>
            <article className="card step">
              <div className="step-num">2</div>
              <h3>Unlock the full report</h3>
              <p>
                Pay once for the complete history — finance, stolen and
                write-off markers, mileage, MOT, keepers, plate changes and
                recalls.
              </p>
            </article>
            <article className="card step">
              <div className="step-num">3</div>
              <h3>Buy, bargain, or walk away</h3>
              <p>
                Use clear pass / flag results to ask the right questions,
                negotiate with evidence, or avoid an expensive mistake
                altogether.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- Why check ---------- */}
      <section className="section">
        <div className="wrap split">
          <div>
            <span className="eyebrow"><Eye size={15} aria-hidden="true" /> Why check first</span>
            <h2 style={{ fontSize: "clamp(1.8rem,3.4vw,2.5rem)", margin: "16px 0 12px" }}>
              The cheapest time to find a problem is before you own it
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "1.05rem" }}>
              Sellers don't always know — or mention — a car's full past. A
              history check turns guesswork into specific, answerable
              questions.
            </p>
            <ul className="tick-list">
              <li>
                <BadgeCheck size={22} aria-hidden="true" />
                <span><b>Finance still owed?</b><span>The lender may have a claim on the car, even after you've paid the seller.</span></span>
              </li>
              <li>
                <BadgeCheck size={22} aria-hidden="true" />
                <span><b>Written off and repaired?</b><span>Past insurance damage affects safety, insurance and resale value.</span></span>
              </li>
              <li>
                <BadgeCheck size={22} aria-hidden="true" />
                <span><b>Mileage that doesn't add up?</b><span>Recorded readings expose clocking and gaps worth querying.</span></span>
              </li>
              <li>
                <BadgeCheck size={22} aria-hidden="true" />
                <span><b>Stolen or cloned?</b><span>Police and insurance markers protect you from buying a car that gets seized.</span></span>
              </li>
            </ul>
          </div>
          <SampleReportCard cta={false} />
        </div>
      </section>

      {/* ---------- Pricing preview ---------- */}
      <section className="section section-alt" id="pricing">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow"><ClipboardCheck size={15} aria-hidden="true" /> Pricing</span>
            <h2>One report. One clear price.</h2>
            <p>No subscriptions and no hidden fees — £55 one-time for the complete vehicle history report.</p>
          </div>
          <div className="grid" style={{ maxWidth: 480, marginInline: "auto" }}>
            {plans.map((plan) => (
              <article className={`card plan${plan.featured ? " featured" : ""}`} key={plan.id}>
                {plan.featured && <span className="plan-tag">One-time payment</span>}
                <h3>{plan.name}</h3>
                {plan.price ? (
                  <p className="price">{plan.price} <small>/ {plan.unit}</small></p>
                ) : (
                  <p className="price price-pending">Price confirmed<br />before payment</p>
                )}
                <p className="blurb">{plan.blurb}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><Check size={18} aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>
                <Link className={`btn ${plan.featured ? "btn-primary" : "btn-ghost"}`} href="/#check">
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" id="faq">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq">
            {faqs.slice(0, 4).map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 28 }}>
            <Link href="/faq">Read all FAQs <ArrowRight size={15} aria-hidden="true" style={{ verticalAlign: "-2px" }} /></Link>
          </p>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>Found a car you like?</h2>
              <p>
                Check it now, while walking away is still free. Enter the
                registration and confirm the vehicle details.
              </p>
            </div>
            <PlateForm
              id="cta-reg"
              buttonLabel="Check this car"
              note="No account needed · Full price confirmed before payment"
            />
          </div>
        </div>
      </section>
    </>
  );
}

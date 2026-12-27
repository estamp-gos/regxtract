import type { Metadata } from "next";
import ReportDownload from "@/components/ReportDownload";

export const metadata: Metadata = {
  title: "Thank you — order confirmed",
  description:
    "Thank you for your RegXtract order. Your report downloads automatically and is also delivered to your email within 30–60 minutes.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Order confirmed</span>
          <h1>Thank you for your order</h1>
          <p>
            Your payment has been received and your vehicle history report is
            now being prepared.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <ReportDownload />
        </div>
      </section>
    </>
  );
}

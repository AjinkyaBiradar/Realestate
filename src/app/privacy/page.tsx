import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";

export const metadata: Metadata = {
  title: "Privacy Policy · KAIROS Lakeside Sanctuary",
  description:
    "How KAIROS Architectural Estates Oy handles private viewing enquiries, NDA requests, and personal contact details.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="sec" style={{ minHeight: "100vh", paddingTop: "96px" }}>
      <div className="wrap" style={{ maxWidth: "74ch" }}>
        <Link
          href="/"
          className="btn btn--ghost"
          style={{ marginBottom: "28px", display: "inline-flex" }}
        >
          ← Back to KAIROS Sanctuary
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
          <BrandLogo size={32} />
          <span className="eyebrow" style={{ margin: 0 }}>
            Legal &amp; Client Discretion
          </span>
        </div>

        <h1 style={{ fontSize: "clamp(30px, 4vw, 46px)", lineHeight: 1.1, marginBottom: "20px" }}>
          Privacy Policy
        </h1>
        <p className="lede" style={{ marginBottom: "32px" }}>
          KAIROS Architectural Estates Oy respects your privacy and handles every viewing enquiry
          under strict confidentiality.
        </p>

        <div className="amen" style={{ gridTemplateColumns: "1fr", gap: "24px" }}>
          <div>
            <b>1. Information We Collect</b>
            <p>
              When you submit a private viewing or spatial walkthrough request, we collect only the
              details you provide: your name, direct contact method (phone, Signal, or WhatsApp),
              preferred viewing window, party size, and optional bespoke requirements.
            </p>
          </div>
          <div>
            <b>2. Purpose &amp; Discretion</b>
            <p>
              Your details are used solely by our Estate Director team to coordinate your requested
              viewing, arrival logistics, or NDA documentation. We never sell, rent, or syndicate
              client information to third-party brokers or marketing lists.
            </p>
          </div>
          <div>
            <b>3. Retention &amp; Your Rights</b>
            <p>
              Enquiry records are retained only for the duration of your active consultation and
              deleted promptly upon request. To access, correct, or erase your data, email{" "}
              <a href="mailto:concierge@kairos-sanctuary.example" style={{ textDecoration: "underline" }}>
                concierge@kairos-sanctuary.example
              </a>{" "}
              or call{" "}
              <a href="tel:+358942450810" style={{ textDecoration: "underline" }}>
                +358 9 4245 0810
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

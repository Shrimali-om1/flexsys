import Link from "next/link";

export default function CTABand() {
  return (
    <div className="cta-band">
      <div className="cta-orange-bar" />
      <div className="container">
        <div className="cta-inner">
          <div>
            <div className="cta-title">
              Ready to Source with <span>Confidence?</span>
            </div>
            <div className="cta-sub">
              Talk to our technical team. Get the right Flexsys hose for your application —
              Quality, Performance, Assurance guaranteed.
            </div>
          </div>
          <div className="cta-actions">
            <Link href="#contact" className="btn-orange">
              Request a Quote →
            </Link>
            <Link href="#contact" className="btn-outline">
              Contact Sales Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

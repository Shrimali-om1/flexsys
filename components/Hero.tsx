import Link from "next/link";
import FlexsysMark from "./FlexsysMark";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-dots" />
      <div className="hero-glow" />
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-badge">Proudly Manufacturing Since 1999 · Ahmedabad, India</div>
          <h1 className="hero-tagline">
            <span className="light">High Pressure</span>
            Rubber Hoses
            <span className="orange">Built to Perform.</span>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-mont)",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "rgba(255,255,255,0.75)",
              marginBottom: "1.4rem",
            }}
          >
            Delivering hoses to industries.
          </p>
          <div className="hero-qpa">
            <div className="qpa-item">Quality</div>
            <div className="qpa-item">Performance</div>
            <div className="qpa-item">Assurance</div>
          </div>
          <p className="hero-desc">
            Flexsys Gummi Hoses Pvt. Ltd. is a synergy between knowledge management of highly
            qualified technical personnel and radical innovative thinking — delivering superior
            quality hoses for automobile, agriculture, earthmoving, drilling, construction, mining
            &amp; petrochemical industries.
          </p>
          <div className="hero-btns">
            <Link href="#products" className="btn-orange">
              View Products
            </Link>
            <a href="/flexsys-product-catalogue.pdf" download className="btn-outline">
              Request Catalogue
            </a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-logo-panel">
            <FlexsysMark variant="hero" />
            <p>Quality · Performance · Assurance</p>
          </div>
          <div className="hero-stats">
            <div className="h-stat">
              <div className="h-stat-n">
                25<sup>+</sup>
              </div>
              <div className="h-stat-l">Years Experience</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">
                10<sup>+</sup>
              </div>
              <div className="h-stat-l">Product Lines</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">
                PAN<sup></sup>
              </div>
              <div className="h-stat-l">India Network</div>
            </div>
            <div className="h-stat">
              <div className="h-stat-n">
                420<sup>bar</sup>
              </div>
              <div className="h-stat-l">Max Working Pressure</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

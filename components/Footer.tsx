import Link from "next/link";
import FlexsysMark from "./FlexsysMark";

const FOOTER_PRODUCTS = [
  "FLEX SAE 100R1",
  "FLEX SAE 100R2",
  "FLEX SAE 100R3",
  "FLEX SAE 100R4",
  "FLEX 3 Wire",
  "FLEX Steam HT-1 & HT-2",
  "FLEX Petroking",
];

const FOOTER_COMPANY = [
  { label: "About Us", href: "#about" },
  { label: "The Philosophy", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Dealer Network", href: "#network" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <FlexsysMark variant="footer" />
          <p>
            Supplying superior quality products that enhance overall performance, providing
            assurance to our customers across India. Established 1999.
          </p>
          <div className="footer-tagline">Quality · Performance · Assurance</div>
        </div>
        <div>
          <div className="footer-col-title">Products</div>
          <ul className="footer-links">
            {FOOTER_PRODUCTS.map((p) => (
              <li key={p}>
                <Link href="#products">{p}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            {FOOTER_COMPANY.map((c) => (
              <li key={c.label}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li>
              <a href="tel:+919727909601">+91 97279 09601</a>
            </li>
            <li>
              <a href="tel:+918128394524">+91 81283 94524</a>
            </li>
            <li>
              <a href="mailto:mbtflexsys@yahoo.com">mbtflexsys@yahoo.com</a>
            </li>
            <li>
              <a
                href="https://maps.app.goo.gl/bmM3QcCtWiyCDyMK6?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find Us on Maps
              </a>
            </li>
            <li>
              <a href="http://www.flexsyshoses.com">www.flexsyshoses.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">
          © {new Date().getFullYear()} Flexsys Gummi Hoses Pvt. Ltd. All rights reserved. |
          Ahmedabad, India 🇮🇳
        </div>
        <div className="footer-badges">
          <div className="f-badge">Est. 1999</div>
          <div className="f-badge">Make in India</div>
        </div>
      </div>
    </footer>
  );
}

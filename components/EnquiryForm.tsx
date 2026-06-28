"use client";

import { useState } from "react";

const PRODUCT_TYPES = [
  "Steam Hose",
  "Air / Water Hose",
  "EPDM Rubber Steam Hose (Steel Wire)",
  "Nitrogen Hose",
  "Hydraulic Hose",
  "Other / Custom Requirement",
];

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    // TODO: wire this up to an actual form handler / API route / email service.
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <div className="form-box-title">Send an Enquiry</div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="fullName">Full Name *</label>
          <input id="fullName" type="text" placeholder="Your name" required />
        </div>
        <div className="form-field">
          <label htmlFor="company">Company</label>
          <input id="company" type="text" placeholder="Company name" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Phone *</label>
          <input id="phone" type="tel" placeholder="+91 00000 00000" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input id="email" type="email" placeholder="you@company.com" required />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="productType">Product Type *</label>
        <select id="productType" defaultValue="" required>
          <option value="" disabled>
            Select product type...
          </option>
          {PRODUCT_TYPES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="bore">Bore Size (I.D.)</label>
          <input id="bore" type="text" placeholder={'e.g. 1" / 1/2"'} />
        </div>
        <div className="form-field">
          <label htmlFor="length">Length Required</label>
          <input id="length" type="text" placeholder="e.g. 30 meters x 20 lengths" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="location">City / State</label>
        <input id="location" type="text" placeholder="Your location" />
      </div>
      <div className="form-field">
        <label htmlFor="requirements">Additional Requirements / Specifications</label>
        <textarea
          id="requirements"
          placeholder="Please specify: working pressure, standard/grade, quantity, application details, and any other requirements..."
        />
      </div>
      <button className="btn-submit" type="submit" style={sent ? { background: "#1a6b2e" } : undefined}>
        {sent ? "Enquiry Sent ✓" : "Send Enquiry →"}
      </button>
      <a
        href="/flexsys-product-catalogue.pdf"
        download
        style={{
          display: "block",
          textAlign: "center",
          marginTop: "0.9rem",
          fontFamily: "var(--font-mont)",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--orange)",
          textDecoration: "none",
        }}
      >
        ⬇ Download Product Catalogue (PDF)
      </a>
    </form>
  );
}

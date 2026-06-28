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

type Status = "idle" | "loading" | "success" | "error";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("https://formspree.io/f/xvzjrvzl", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <div className="form-box-title">Send an Enquiry</div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="fullName">Full Name *</label>
          <input id="fullName" name="fullName" type="text" placeholder="Your name" required />
        </div>
        <div className="form-field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" placeholder="Company name" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Phone *</label>
          <input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" placeholder="you@company.com" required />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="productType">Product Type *</label>
        <select id="productType" name="productType" defaultValue="" required>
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
          <input id="bore" name="bore" type="text" placeholder={'e.g. 1" / 1/2"'} />
        </div>
        <div className="form-field">
          <label htmlFor="length">Length Required</label>
          <input id="length" name="length" type="text" placeholder="e.g. 30 meters x 20 lengths" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="location">City / State</label>
        <input id="location" name="location" type="text" placeholder="Your location" />
      </div>
      <div className="form-field">
        <label htmlFor="requirements">Additional Requirements / Specifications</label>
        <textarea
          id="requirements"
          name="requirements"
          placeholder="Please specify: working pressure, standard/grade, quantity, application details, and any other requirements..."
        />
      </div>

      <button
        className="btn-submit"
        type="submit"
        disabled={status === "loading" || status === "success"}
        style={status === "success" ? { background: "#1a6b2e" } : undefined}
      >
        {status === "loading" && "Sending…"}
        {status === "success" && "Enquiry Sent ✓"}
        {status === "error" && "Send Enquiry →"}
        {status === "idle" && "Send Enquiry →"}
      </button>

      {status === "success" && (
        <p style={{ textAlign: "center", color: "#1a6b2e", fontWeight: 600, marginTop: "0.6rem" }}>
          ✅ Thank you! We&apos;ll get back to you shortly.
        </p>
      )}
      {status === "error" && (
        <p style={{ textAlign: "center", color: "#c0392b", fontWeight: 600, marginTop: "0.6rem" }}>
          ❌ Something went wrong. Please try again or email us directly.
        </p>
      )}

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

import Reveal from "./Reveal";
import { products } from "@/lib/products";

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="container">
        <Reveal className="products-header">
          <div>
            <div className="section-label">Our Range</div>
            <h2 className="section-title">
              Product <em>Catalogue</em>
            </h2>
          </div>
        </Reveal>
        <Reveal as="p" className="products-intro">
          All Flexsys hoses are manufactured to stringent quality standards with full technical
          specifications. Working temperature range −40°C to +120°C unless otherwise specified.
          All pressure ratings in PSI; dimensions in inches and mm.
        </Reveal>

        {products.map((product) => (
          <Reveal as="div" className="product-block" key={product.id}>
            <div className="product-block-header">
              <div className="product-meta">
                <div className="product-tag">{product.tag}</div>
                <div className="product-name">{product.name}</div>
                <div className="spec-grid">
                  {product.specs.map((s) => (
                    <div className="spec-item" key={s.label}>
                      <span className="spec-label">{s.label}</span>
                      <span className="spec-value">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th colSpan={2} className="group">
                      Inside Diameter
                    </th>
                    <th colSpan={2} className="group">
                      Outer Cover Diameter
                    </th>
                    <th>Max. Working Pressure (psi)</th>
                    <th>Min. Burst Pressure (psi)</th>
                    <th>Min. Bend Radius (mm)</th>
                  </tr>
                  <tr>
                    <th>inch</th>
                    <th>mm</th>
                    <th>inch</th>
                    <th>mm</th>
                    <th>psi</th>
                    <th>psi</th>
                    <th>mm</th>
                  </tr>
                </thead>
                <tbody>
                  {product.table.map((row, i) => (
                    <tr key={i}>
                      <td>{row.idIn}</td>
                      <td>{row.idMm}</td>
                      <td>{row.odIn}</td>
                      <td>{row.odMm}</td>
                      <td>{row.maxPsi}</td>
                      <td>{row.burstPsi}</td>
                      <td>{row.bendMm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {product.footnote && (
                <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", marginTop: "0.5rem" }}>
                  {product.footnote}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

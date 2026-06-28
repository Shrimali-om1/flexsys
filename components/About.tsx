import Reveal from "./Reveal";

const PILLARS = [
  {
    title: "The Philosophy",
    text: "Quality, Performance & Assurance — supplying superior quality products that enhance overall performance and provide assurance to our customers.",
  },
  {
    title: "The Organisation",
    text: "Founded in 1999, Flexsys Gummi Hoses Pvt. Ltd. operates from Ahmedabad as a dedicated manufacturer of high-pressure hydraulic hoses. Our team of experienced engineers and technical specialists drives continuous improvement across every stage — from raw material selection to final testing — ensuring products that meet and exceed industry benchmarks.",
  },
  {
    title: "The Product",
    text: "Once an ace in hydraulic hose manufacturing, today Flexsys has evolved to specialise in steam hoses — constantly upgrading and diversifying to ensure uncompromising quality.",
  },
  {
    title: "The Network",
    text: "Wide-spread dealer network mapping the entire country — North, South, East & West. Pan-India reach backed by strong distributor relationships built over three decades.",
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-content">
            <div className="section-label">Who We Are</div>
            <h2 className="section-title">
              The <em>Philosophy</em>
            </h2>
            <p style={{ marginTop: "1.2rem" }}>
              Quality – Performance – Assurance. Three self-explanatory terms that together
              translate as{" "}
              <strong>
                &ldquo;supplying superior quality products that enhance the overall performance,
                providing assurance in reference to this choice of dealing with the pros in the
                industry.&rdquo;
              </strong>
            </p>
            <p>
              Set up in the year <strong>1999</strong>, Flexsys Gummi Hoses Pvt. Ltd. is a
              wonderful synergy between knowledge management of highly qualified technical
              personnel and radical innovative thinking of today&apos;s youth — thus striking an
              optimal balance amongst invaluable experience and quest for reaching new horizons
              through rapid global expansion.
            </p>
            <p>
              Flexsys Gummi Pvt. Ltd. is an ace manufacturer of{" "}
              <strong>High Pressure Hydraulic Hoses</strong> primarily utilised in automobile,
              agriculture, earthmoving, drilling, construction, mining &amp; petrochemical
              industries. Modern testing equipment form the quality pillars of the firm.
            </p>
          </Reveal>
          <Reveal className="about-pillars" delay="rd1">
            {PILLARS.map((p) => (
              <div className="pillar" key={p.title}>
                <div className="pillar-title">{p.title}</div>
                <div className="pillar-text">{p.text}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

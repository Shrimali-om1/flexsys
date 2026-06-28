import Reveal from "./Reveal";

const CARDS = [
  {
    icon: "🎯",
    title: "Quality Assurance",
    text: "Modern testing equipment forms the quality backbone of Flexsys. Every hose is tested before dispatch to ensure consistent performance.",
  },
  {
    icon: "🏭",
    title: "Expert Manufacturing",
    text: "Over 25 years of precision rubber hose manufacturing. A synergy of experienced professionals and innovative thinking driving continuous improvement.",
  },
  {
    icon: "🌐",
    title: "Pan-India Network",
    text: "Wide dealer coverage across North, South, East & West India. Flexsys has you covered nationwide.",
  },
  {
    icon: "⚙️",
    title: "Constant Innovation",
    text: "Always on the run for improvement, upgradation & diversification. Flexsys meets the ever-growing demand for varied high pressure hoses across all industries.",
  },
];

export default function WhyUs() {
  return (
    <section className="why">
      <div className="why-dots" />
      <div className="container">
        <Reveal>
          <div className="section-label">Why Choose Us</div>
          <h2 className="section-title">
            The <em>Flexsys</em> Advantage
          </h2>
        </Reveal>
        <Reveal className="why-grid" style={{ marginTop: "3rem" }}>
          {CARDS.map((c) => (
            <div className="why-card" key={c.title}>
              <div className="why-icon">{c.icon}</div>
              <div className="why-title">{c.title}</div>
              <div className="why-text">{c.text}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

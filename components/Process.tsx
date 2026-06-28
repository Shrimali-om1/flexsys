import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    icon: "✉️",
    title: "Enquiry",
    text: "Contact us by phone, email or visit. Our team responds within hours.",
  },
  {
    n: "02",
    icon: "🔍",
    title: "Analysis",
    text: "Technical team reviews your application and specifications.",
  },
  {
    n: "03",
    icon: "📋",
    title: "Quotation",
    text: "Competitive pricing with full product specification details.",
  },
  {
    n: "04",
    icon: "🏭",
    title: "Production",
    text: "Manufactured at our Ahmedabad-region facility under strict quality checks.",
  },
  {
    n: "05",
    icon: "🚛",
    title: "Delivery",
    text: "Dispatched via our dealer network or direct. Pan-India coverage.",
  },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <Reveal style={{ textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            How We Work
          </div>
          <h2 className="section-title">
            From Enquiry to <em>Delivery</em>
          </h2>
        </Reveal>
        <Reveal className="process-steps">
          {STEPS.map((step) => (
            <div className="step" key={step.n}>
              <div className="step-dot">
                <div className="step-n">{step.n}</div>
                <div className="step-ico">{step.icon}</div>
              </div>
              <div className="step-title">{step.title}</div>
              <div className="step-text">{step.text}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

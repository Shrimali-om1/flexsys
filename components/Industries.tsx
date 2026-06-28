import Reveal from "./Reveal";

const INDUSTRIES = [
  { icon: "🚗", name: "Automobile", sub: "Braking, steering, fuel & hydraulic systems" },
  { icon: "🌾", name: "Agriculture", sub: "Tractors, implements & irrigation machinery" },
  { icon: "🏗️", name: "Earthmoving", sub: "Excavators, cranes, dozers & loaders" },
  { icon: "⛏️", name: "Mining", sub: "Drill rigs, conveyors & underground equipment" },
  { icon: "🏢", name: "Construction", sub: "Concrete pumps, compactors & heavy machinery" },
  { icon: "🛢️", name: "Petrochemical", sub: "Refineries, fuel transfer & process plants" },
  { icon: "🔩", name: "Drilling", sub: "Oil rigs, water wells & geotechnical drilling" },
  { icon: "⚡", name: "Power & Utilities", sub: "Steam lines, cooling & industrial process" },
  { icon: "⛽", name: "Petrol Pumps", sub: "Diesel & fuel dispensing — FLEX Petroking" },
];

export default function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="container">
        <Reveal>
          <div className="section-label">Sectors We Serve</div>
          <h2 className="section-title">
            Industries We <em>Power</em>
          </h2>
        </Reveal>
        <Reveal className="ind-grid" style={{ marginTop: "3rem" }}>
          {INDUSTRIES.map((ind, i) => (
            <div className="ind-card" key={ind.name}>
              <div className="ind-num">{String(i + 1).padStart(2, "0")}</div>
              <div className="ind-icon">{ind.icon}</div>
              <div className="ind-info">
                <div className="ind-name">{ind.name}</div>
                <div className="ind-sub">{ind.sub}</div>
              </div>
              <div className="ind-arrow">›</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

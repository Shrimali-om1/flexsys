import Reveal from "./Reveal";

const ZONES = [
  {
    name: "North Zone",
    cities: ["Delhi", "Jaipur", "Udaipur", "Bhilwara"],
  },
  {
    name: "South Zone",
    cities: ["Chennai", "Hyderabad", "Bangalore", "Salem", "Coimbatore"],
  },
  {
    name: "West Zone",
    cities: [
      "Ahmedabad",
      "Rajkot",
      "Vadodara",
      "Mehsana",
      "Surat",
      "Vapi",
      "Mumbai",
      "Pune",
      "Kolhapur",
      "Bhopal",
      "Indore",
      "Raipur",
    ],
  },
  {
    name: "East Zone",
    cities: ["Kolkata", "Ranchi", "Rourkella"],
  },
];

export default function Network() {
  return (
    <section className="network" id="network">
      <div className="container">
        <Reveal>
          <div className="section-label">Our Reach</div>
          <h2 className="section-title">
            Dealer <em>Network</em>
          </h2>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "0.95rem",
              color: "var(--text-dim)",
              maxWidth: 600,
            }}
          >
            Flexsys maintains a Pan-India presence, with a dealer and distributor network spanning
            all four zones of the country.
          </p>
        </Reveal>

        <Reveal className="network-grid">
          {ZONES.map((zone) => (
            <article className="zone-card" key={zone.name}>
              <div className="zone-title">
                <span className="zone-icon" aria-hidden="true">
                  🧭
                </span>
                {zone.name}
              </div>
              <ul className="zone-cities" aria-label={`${zone.name} locations`}>
                {zone.cities.map((city) => (
                  <li className="city-tag" key={city}>
                    {city}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

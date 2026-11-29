import { services, trades } from "../data";

const icons = [
  <svg key="home" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M5 15.5 16 6l11 9.5" />
    <path d="M8 14.5V26h16V14.5" />
    <path d="M13 26v-7h6v7" />
  </svg>,
  <svg key="commercial" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M7 26V8h10v18" />
    <path d="M17 14h8v12" />
    <path d="M10 12h4M10 16h4M10 20h4M20 18h2M20 22h2M5 26h22" />
  </svg>,
  <svg key="rcc" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M8 26V10M16 26V6M24 26V14" />
    <path d="M5 26h22M6 10h4M14 6h4M22 14h4" />
  </svg>,
  <svg key="finish" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M6 22 16 8l10 14" />
    <path d="M9 22h14v4H9z" />
    <path d="M12 18h8" />
  </svg>,
  <svg key="repair" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 5 7 9v7c0 6 4 9.5 9 11 5-1.5 9-5 9-11V9z" />
    <path d="M12 16.5 15 19.5 21 12.5" />
  </svg>,
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">
            <span>02</span> Services
          </p>
          <h2>Every stage, from the frame to the final surface.</h2>
          <p>
            Residential and commercial construction, reinforced concrete,
            finishing, and repair — scoped as one job rather than a chain of
            handoffs.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{icons[index]}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <ul className="trades" aria-label="Trades we execute">
          {trades.map((trade) => (
            <li key={trade}>{trade}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

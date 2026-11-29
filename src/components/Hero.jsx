import { company } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-brand">
        <img
          src="/logo.jpg"
          alt="RAZA Construction emblem: a navy shield with a gold crane, the letter R, and a building"
        />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Established {company.established} · Civil turnkey</p>
        <h1>
          We build
          <span>dreams.</span>
        </h1>
        <span className="gold-rule" aria-hidden="true" />
        <p className="lede">
          End-to-end building work for homes, commercial spaces, and mixed-use
          projects. From the first design to the last finish — structure,
          waterproofing, marble, and interiors — carried out with precision,
          transparency, and a schedule you can plan around.
        </p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#projects">
            View projects
          </a>
          <a className="btn btn-line" href="#contact">
            Talk to us
          </a>
        </div>
        <p className="hero-phone">
          <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </div>
    </section>
  );
}

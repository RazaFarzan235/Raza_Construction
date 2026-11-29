import { company, places, values } from "../data";

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div>
          <p className="kicker">
            <span>01</span> About the company
          </p>
          <h2>A civil firm that stays with the job until the space is finished.</h2>
          <p>
            {company.name}, established in {company.established}, is a
            construction company specialising in end-to-end building solutions
            across {company.region}. We handle every stage — from initial
            design to final finishing — with precision, transparency, and
            professionalism.
          </p>
          <p>
            Our mission is to create durable, functional, and aesthetically
            resolved spaces, whether residential, commercial, or mixed-use.
            Integrity, quality, and client satisfaction are how we intend to
            set a clear standard in the work we take on.
          </p>
          <p className="founded">
            <strong>{company.established}</strong>
            <span>Established · {company.region}</span>
          </p>
          <ul className="values">
            {values.map((value) => (
              <li key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="collage">
          <img
            className="collage-a"
            src="/projects/dreamwood-render.jpg"
            alt="Architectural view of DDSR Dreamwood, a residential tower in Nerul"
          />
          <img
            className="collage-b"
            src="/projects/khar-kitchen.jpg"
            alt="Modular kitchen with dark stone counters in a Khar West apartment"
          />
          <img
            className="collage-c"
            src="/projects/dreamwood-shutter.jpg"
            alt="Slab shuttering on a live RAZA Construction RCC site"
          />
          <figcaption>
            Sites and finishes across {places.join(", ")}.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

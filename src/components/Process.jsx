import { steps } from "../data";

export default function Process() {
  return (
    <section className="section approach" id="approach">
      <div className="wrap">
        <div className="section-head light">
          <p className="kicker">
            <span>04</span> Approach
          </p>
          <h2>How a RAZA Construction job moves.</h2>
          <p>
            Design intent, structure, and finishing stay with one team, so the
            handover matches the drawing you approved.
          </p>
        </div>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { useMemo, useState } from "react";
import { company, services } from "../data";

const empty = {
  name: "",
  phone: "",
  email: "",
  type: services[0].title,
  location: "",
  message: "",
};

function normalisePhone(value) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return digits;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const mailto = useMemo(() => {
    const subject = `Project enquiry — ${values.type}`;
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || "—"}`,
      `Project type: ${values.type}`,
      `Location: ${values.location || "—"}`,
      "",
      values.message,
    ].join("\n");
    return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values]);

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(normalisePhone(values.phone))) {
      next.phone = "Enter a 10-digit mobile number.";
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid email, or leave this blank.";
    }
    if (values.message.trim().length < 12) {
      next.message = "Add a sentence on the site and the work you need.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setReady(true);
  }

  return (
    <section className="section contact" id="contact">
      <div className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="kicker dark">
              <span>05</span> Start a project
            </p>
            <h2>Have a building, a flat, or a repair to take on?</h2>
          </div>
          <p>
            Share the location and the scope — structure, finishing, interiors,
            or repair. We will tell you how {company.name} would carry it.
          </p>
        </div>
      </div>
      <div className="wrap contact-grid">
        <div className="contact-card">
          <h2>Talk to {company.name}</h2>
          <p>
            We work across {company.region}, including Khar West, Panvel,
            Nerul, Ghatkopar, and Saki Naka. Call, write, or send the enquiry
            and we will pick it up from there.
          </p>
          <dl>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={company.instagram} target="_blank" rel="noopener noreferrer">
                  @raza_construction43
                </a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">
                  Message {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>Work</dt>
              <dd>Residential, commercial, RCC, finishing, and repairs</dd>
            </div>
          </dl>
        </div>
        {ready ? (
          <div className="form-success" role="status">
            <p className="kicker">
              <span>Ready</span> Your enquiry
            </p>
            <h3>Thank you, {values.name.trim().split(" ")[0]}.</h3>
            <p>
              This is a static site, so the note stays on your device until you
              email it. Open your mail app with the details filled in, or call
              us directly on {company.phoneDisplay}.
            </p>
            <a className="btn btn-gold" href={mailto}>
              Email this enquiry
            </a>
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                setReady(false);
                setValues(empty);
              }}
            >
              Write another note
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="fields">
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={update}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile"
                  value={values.phone}
                  onChange={update}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </label>
              <label>
                Email <span className="optional">optional</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </label>
              <label>
                Project type
                <select name="type" value={values.type} onChange={update}>
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label>
              Site location <span className="optional">optional</span>
              <input
                name="location"
                placeholder="Area, building, or city"
                value={values.location}
                onChange={update}
              />
            </label>
            <label>
              Scope
              <textarea
                name="message"
                rows={5}
                placeholder="What should be built, finished, or repaired?"
                value={values.message}
                onChange={update}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </label>
            <button className="btn btn-gold" type="submit">
              Prepare enquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

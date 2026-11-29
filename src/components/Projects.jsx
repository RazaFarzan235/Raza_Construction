import { useEffect, useState } from "react";
import { filters, projects } from "../data";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const [photo, setPhoto] = useState(0);

  const visible = projects.filter(
    (project) => filter === "all" || project.filter === filter
  );

  useEffect(() => {
    if (!active) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setPhoto((index) => (index + 1) % active.images.length);
      }
      if (event.key === "ArrowLeft") {
        setPhoto(
          (index) => (index - 1 + active.images.length) % active.images.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const current = active?.images[photo];

  return (
    <section className="section projects" id="projects">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">
            <span>03</span> Selected work
          </p>
          <h2>Projects clients can walk through.</h2>
          <p>
            A flagship finishing job in Khar West, repairs in Panvel, two
            apartment interiors, and a live RCC tower at Nerul. Photographs are
            from the project profile.
          </p>
        </div>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => {
            const count =
              item.id === "all"
                ? projects.length
                : projects.filter((project) => project.filter === item.id)
                    .length;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={filter === item.id ? "on" : ""}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="project-grid">
          {visible.map((project) => {
            const feature = project.featured && (filter === "all" || filter === "ongoing");
            return (
              <article
                key={project.id}
                className={`project-card ${feature ? "feature" : ""}`}
              >
                <button
                  type="button"
                  className="project-hit"
                  onClick={() => {
                    setActive(project);
                    setPhoto(0);
                  }}
                >
                  <div className="project-media">
                    <img
                      src={project.images[0].src}
                      alt=""
                    />
                    <span className={`pill ${project.tone}`}>{project.status}</span>
                  </div>
                  <div className="project-body">
                    <p className="project-loc">{project.location}</p>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <span className="project-more">View project</span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {active && current && (
        <div className="backdrop" onClick={() => setActive(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dlg-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-photo">
              <img src={current.src} alt={current.caption} />
              {active.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="photo-nav prev"
                    aria-label="Previous photo"
                    onClick={() =>
                      setPhoto(
                        (index) =>
                          (index - 1 + active.images.length) %
                          active.images.length
                      )
                    }
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="photo-nav next"
                    aria-label="Next photo"
                    onClick={() =>
                      setPhoto((index) => (index + 1) % active.images.length)
                    }
                  >
                    ›
                  </button>
                </>
              )}
            </div>
            <div className="modal-copy">
              <button
                type="button"
                className="modal-close"
                onClick={() => setActive(null)}
                aria-label="Close project"
              >
                Close
              </button>
              <p className="project-loc">{active.location}</p>
              <h2 id="dlg-title">{active.title}</h2>
              <p className="modal-status">{active.status}</p>
              <p>{active.scope}</p>
              <dl className="meta">
                {active.meta.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="caption">
                {photo + 1} / {active.images.length} — {current.caption}
              </p>
              {active.images.length > 1 && (
                <div className="thumbs">
                  {active.images.map((image, index) => (
                    <button
                      type="button"
                      key={image.src}
                      className={index === photo ? "on" : ""}
                      onClick={() => setPhoto(index)}
                      aria-label={`Show photo ${index + 1}: ${image.caption}`}
                    >
                      <img src={image.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <a className="btn btn-gold" href="#contact" onClick={() => setActive(null)}>
                Discuss a similar scope
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

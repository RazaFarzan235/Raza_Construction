import { useEffect, useRef, useState } from "react";
import { filters, projects } from "../data";

const groups = [
  {
    id: "ongoing",
    title: "Work in progress",
    text: "Live sites. The work on the ground, shown as it stands.",
    layout: "wip",
  },
  {
    id: "flagship",
    title: "Flagship",
    text: "A delivered finishing job we lead with.",
    layout: "grid",
  },
  {
    id: "completed",
    title: "Completed",
    text: "Repairs and interiors handed over.",
    layout: "grid",
  },
];

function mediaOf(project) {
  const images = project.images.map((item) => ({ kind: "image", ...item }));
  const videos = (project.videos || []).map((item) => ({
    kind: "video",
    ...item,
  }));
  return [...images, ...videos];
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const [photo, setPhoto] = useState(0);
  const closeRef = useRef(null);

  const media = active ? mediaOf(active) : [];
  const current = media[photo];
  const imageCount = active?.images.length || 0;

  useEffect(() => {
    if (!active) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const total = mediaOf(active).length;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setPhoto((index) => (index + 1) % total);
      }
      if (event.key === "ArrowLeft") {
        setPhoto((index) => (index - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  function openProject(project) {
    setActive(project);
    setPhoto(0);
  }

  const visibleGroups = groups
    .filter((group) => filter === "all" || filter === group.id)
    .map((group) => ({
      ...group,
      items: projects.filter((project) => project.filter === group.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section className="section projects" id="projects">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">
            <span>03</span> Selected work
          </p>
          <h2>Projects, divided by where the work stands.</h2>
          <p>
            Live work at Spenta Palazzio in Saki Naka, Omkaar Pride in
            Ghatkopar, and DDSR Dreamwood in Nerul — then a flagship finish in
            Khar West, and completed repairs and interiors. Open any project
            for the photographs, and for site video where we have it.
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

        {visibleGroups.map((group) => (
          <div key={group.id} className={`project-group ${group.id}`}>
            <div className="project-group-head">
              <h3>{group.title}</h3>
              <p>{group.text}</p>
            </div>
            {group.layout === "wip" ? (
              <div className="wip-list">
                {group.items.map((project) => (
                  <article key={project.id} className="wip-card">
                    <button
                      type="button"
                      className="project-hit"
                      onClick={() => openProject(project)}
                    >
                      <div className="project-media">
                        <img src={project.images[0].src} alt="" />
                        <span className={`pill ${project.tone}`}>
                          {project.status}
                        </span>
                        {project.videos?.length > 0 && (
                          <span className="video-flag">
                            {project.videos.length} videos
                          </span>
                        )}
                      </div>
                      <div className="project-body">
                        <p className="project-loc">{project.location}</p>
                        <h3>{project.title}</h3>
                        <p>{project.summary}</p>
                        {project.work && (
                          <ol className="wip-steps">
                            {project.work.map((step, index) => (
                              <li key={step.title}>
                                <strong>
                                  {String(index + 1).padStart(2, "0")} {step.title}
                                </strong>
                                <span>{step.text}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                        <span className="project-more">
                          {project.videos?.length
                            ? "Photos and video"
                            : "View project"}
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="project-grid">
                {group.items.map((project) => (
                  <article key={project.id} className="project-card">
                    <button
                      type="button"
                      className="project-hit"
                      onClick={() => openProject(project)}
                    >
                      <div className="project-media">
                        <img src={project.images[0].src} alt="" />
                        <span className={`pill ${project.tone}`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="project-body">
                        <p className="project-loc">{project.location}</p>
                        <h3>{project.title}</h3>
                        <p>{project.summary}</p>
                        <span className="project-more">View project</span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {active && current && (
        <div className="backdrop" onClick={() => setActive(null)}>
          <div
            className="dialog-frame"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal-x"
              onClick={() => setActive(null)}
              aria-label="Close project"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="dlg-title"
            >
              <div className="modal-layout">
                <div className="modal-photo">
                  {current.kind === "video" ? (
                    <video
                      key={current.src}
                      src={current.src}
                      poster={current.poster}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img src={current.src} alt={current.caption} />
                  )}
                  {media.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="photo-nav prev"
                        aria-label="Previous"
                        onClick={() =>
                          setPhoto(
                            (index) => (index - 1 + media.length) % media.length
                          )
                        }
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        className="photo-nav next"
                        aria-label="Next"
                        onClick={() =>
                          setPhoto((index) => (index + 1) % media.length)
                        }
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>
                <div className="modal-copy">
                  <p className="project-loc">{active.location}</p>
                  <h2 id="dlg-title">{active.title}</h2>
                  <p className="modal-status">{active.status}</p>
                  <p>{active.scope}</p>
                  {active.work && (
                    <>
                      <p className="media-label">On site now</p>
                      <ol className="wip-steps modal-steps">
                        {active.work.map((step, index) => (
                          <li key={step.title}>
                            <strong>
                              {String(index + 1).padStart(2, "0")} {step.title}
                            </strong>
                            <span>{step.text}</span>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                  <dl className="meta">
                    {active.meta.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="caption">
                    {photo + 1} / {media.length} — {current.caption}
                  </p>
                  {imageCount > 1 && (
                    <div className="media-block">
                      <p className="media-label">Photographs</p>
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
                    </div>
                  )}
                  {active.videos?.length > 0 && (
                    <div className="media-block">
                      <p className="media-label">Site video</p>
                      <div className="thumbs">
                        {active.videos.map((video, index) => {
                          const mediaIndex = imageCount + index;
                          return (
                            <button
                              type="button"
                              key={video.src}
                              className={mediaIndex === photo ? "on" : ""}
                              onClick={() => setPhoto(mediaIndex)}
                              aria-label={`Play video ${index + 1}: ${video.caption}`}
                            >
                              <img src={video.poster} alt="" />
                              <span className="play-badge" aria-hidden="true">
                                ▶
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <a
                    className="btn btn-gold"
                    href="#contact"
                    onClick={() => setActive(null)}
                  >
                    Discuss a similar scope
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

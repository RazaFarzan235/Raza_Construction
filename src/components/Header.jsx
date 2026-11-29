import { useEffect, useState } from "react";
import { company } from "../data";

const links = [
  { href: "#about", id: "about", label: "About" },
  { href: "#services", id: "services", label: "Services" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#approach", id: "approach", label: "Approach" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 150;
      let current = "";
      links.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= marker) current = link.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="gold-line" />
      <div className="topbar">
        <p>{company.region}</p>
        <p>
          <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          <span aria-hidden="true"> / </span>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </div>
      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/logo-mark.png" alt="RAZA Construction" />
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span />
          <span />
        </button>
        <div id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Start a project
          </a>
        </div>
      </nav>
    </header>
  );
}

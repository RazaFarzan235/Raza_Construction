import { company } from "../data";

export default function SocialDock() {
  return (
    <div className="social-dock">
      <a
        className="social-btn social-instagram"
        href={company.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="RAZA Construction on Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
        </svg>
      </a>
      <a
        className="social-btn social-whatsapp"
        href={company.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message RAZA Construction on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 3.1a8.8 8.8 0 0 0-7.6 13.2L3.1 21l4.8-1.3A8.8 8.8 0 1 0 12 3.1zm4.7 12.5c-.2.6-1.2 1.1-1.7 1.1-.4.1-1 .2-1.6 0-.4-.1-1.5-.6-2.7-1.6-1.4-1.2-2.4-2.7-2.5-2.8-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.2.5-.3.8-.3h.5c.2 0 .4 0 .6.5.2.6.8 1.9.8 2s.1.3 0 .5c-.1.2-.2.4-.3.5l-.3.3c-.1.1-.2.3-.1.5.2.3.7 1.1 1.4 1.7.9.8 1.7 1.1 1.9 1.2.2.1.4.1.5-.1.2-.2.6-.7.8-1 .2-.2.4-.2.6-.1.3.1 1.6.8 1.9.9.2.1.4.2.5.3.1.3 0 .8-.2 1.3z"
          />
        </svg>
      </a>
    </div>
  );
}

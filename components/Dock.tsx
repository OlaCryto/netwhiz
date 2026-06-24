import { CalendarIcon, GitHubIcon, MailIcon, XIcon } from "./icons";
import { contact } from "@/lib/content";

// Floating macOS-style dock (inspired by orevbajohn.me's Dock):
// a frosted pill fixed at the bottom-centre. Hover magnifies the item and
// dims the rest (pure CSS); the icon tilts; entrance springs up.
export default function Dock() {
  return (
    <nav className="dock" aria-label="Quick links">
      <a
        className="dock-item"
        href={contact.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="dock-ic">
          <GitHubIcon />
        </span>
        <span className="dock-label">GitHub</span>
      </a>

      <a
        className="dock-item"
        href={contact.x}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="dock-ic">
          <XIcon />
        </span>
      </a>

      <a
        className="dock-item"
        href={contact.mailCompose}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="dock-ic">
          <MailIcon />
        </span>
        <span className="dock-label">Email</span>
      </a>

      <span className="dock-divider" aria-hidden="true" />

      <a
        className="dock-book"
        href={contact.bookCall}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="dock-ic">
          <CalendarIcon />
        </span>
        Book a call
      </a>
    </nav>
  );
}

// src/components/SidebarSocial.tsx
import { contact } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function SidebarSocial() {
  return (
    <>
      {/* Left — social links */}
      <div className="sidebar sidebar-left" aria-label="Social links">
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-icon-link"
          aria-label="GitHub profile"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-icon-link"
          aria-label="LinkedIn profile"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>

      {/* Right — email */}
      <div className="sidebar sidebar-right" aria-label="Email">
        <a
          href={`mailto:${contact.email}`}
          className="sidebar-link"
          aria-label="Send email"
        >
          {contact.email}
        </a>
      </div>
    </>
  );
}

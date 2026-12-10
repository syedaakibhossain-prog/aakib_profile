// src/components/Footer.tsx
import { contact, identity } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <a href="#hero" className="footer-brand mono" aria-label="Back to top">
          <span className="logo-bracket">&lt;</span>
          <span className="logo-core">SAH</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <ul className="footer-links" aria-label="Social links">
          <li>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-github"
              aria-label="GitHub"
            >
              <GitHubIcon width={16} height={16} />
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-linkedin"
              aria-label="LinkedIn"
            >
              <LinkedInIcon width={16} height={16} />
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} id="footer-email" aria-label="Email">
              <MailIcon width={16} height={16} />
              <span>Email</span>
            </a>
          </li>
        </ul>

        <p className="footer-copy">
          Designed &amp; Built by{' '}
          <span className="accent">{identity.fullName}</span> · {CURRENT_YEAR}
        </p>
      </div>
    </footer>
  );
}

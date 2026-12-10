// src/sections/Contact.tsx
import { useState, type FormEvent } from 'react';
import { contactSection, contact } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { useToast } from '../hooks/useToast';
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  SendIcon,
} from '../components/Icons';

export function Contact() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();
  const { onMouseMove } = useSpotlight<HTMLDivElement>();
  const { showToast } = useToast();

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone', label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(`${label} copied to clipboard!`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      showToast(`Could not copy ${label.toLowerCase()}`, 'error');
    }
  };

  const validateForm = () => {
    if (!senderName.trim()) return 'Please enter your name.';
    if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      return 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      return 'Please write a short message (at least 10 characters).';
    }
    return '';
  };

  const handleOpenEmail = (e: FormEvent) => {
    e.preventDefault();
    const err = validateForm();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Hi Syed Aakib,\n\n${message.trim()}\n\n— ${senderName.trim()} (${senderEmail.trim()})`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    showToast('Opening your default email client...');
  };

  const handleCopyDraft = async () => {
    const err = validateForm();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    const formatted = `To: ${contact.email}\nFrom: ${senderName.trim()} <${senderEmail.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast('Message copied to clipboard!');
    } catch {
      showToast('Copy failed — use Open Email App instead', 'error');
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-intro reveal" ref={headerRef}>
          <p className="contact-eyebrow mono">{contactSection.eyebrow}</p>
          <h2 className="contact-heading" id="contact-title">
            {contactSection.heading}
          </h2>
          <p className="contact-body">{contactSection.body}</p>
        </div>

        <div className="contact-grid reveal reveal-delay-1" ref={gridRef}>
          {/* Direct Channels */}
          <div className="contact-channels">
            <div
              className="contact-channel-card spotlight-card tone-teal"
              onMouseMove={onMouseMove}
            >
              <div className="channel-info">
                <span className="channel-icon tone-bg-teal" aria-hidden="true">
                  <MailIcon />
                </span>
                <div>
                  <span className="channel-label mono">Email</span>
                  <a href={`mailto:${contact.email}`} className="channel-value">
                    {contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="channel-copy-btn"
                onClick={() => handleCopy(contact.email, 'email', 'Email')}
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <div
              className="contact-channel-card spotlight-card tone-indigo"
              onMouseMove={onMouseMove}
            >
              <div className="channel-info">
                <span className="channel-icon tone-bg-indigo" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <div>
                  <span className="channel-label mono">Phone</span>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="channel-value"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="channel-copy-btn"
                onClick={() => handleCopy(contact.phone, 'phone', 'Phone number')}
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <div className="contact-social-row">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-tile"
                aria-label="GitHub profile"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-tile"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick Message Composer */}
          <form
            className="contact-form spotlight-card tone-violet"
            onSubmit={handleOpenEmail}
            noValidate
            aria-label="Compose a message"
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name" className="mono">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Jane Doe"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email" className="mono">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="jane@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="mono">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about the internship role or project idea..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {formError && (
              <p className="form-error mono" role="alert">
                {formError}
              </p>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary" id="contact-cta-email">
                <SendIcon />
                <span>Open in Email App</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={handleCopyDraft}
              >
                <CopyIcon />
                <span>Copy Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

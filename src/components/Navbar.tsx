// src/components/Navbar.tsx
import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from './Icons';
import type { Theme } from '../hooks/useTheme';

const NAV_ITEMS = [
  { num: '01.', label: 'About', href: '#about' },
  { num: '02.', label: 'Skills', href: '#skills' },
  { num: '03.', label: 'Projects', href: '#projects' },
  { num: '04.', label: 'Education', href: '#education' },
  { num: '05.', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // If near the bottom of the document, highlight the last section (Contact)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActive('contact');
        return;
      }

      if (window.scrollY < 200) {
        setActive('');
        return;
      }

      const sections = NAV_ITEMS.map((item) => ({
        id: item.href.slice(1),
        el: document.getElementById(item.href.slice(1)),
      }));

      for (const { id, el } of [...sections].reverse()) {
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActive(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize to desktop or Escape key, and lock scroll when open
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="container">
          {/* Logo */}
          <a href="#hero" className="nav-logo" aria-label="Back to top">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-core">SAH</span>
            <span className="logo-bracket">/&gt;</span>
          </a>

          {/* Desktop nav + Theme toggle */}
          <div className="nav-right">
            <nav aria-label="Primary navigation">
              <ul className="nav-links">
                {NAV_ITEMS.map(({ num, label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className={activeSection === href.slice(1) ? 'nav-active' : ''}
                      aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                    >
                      <span className="nav-num">{num}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <span className="theme-toggle-icon">
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </span>
            </button>

            {/* Hamburger */}
            <button
              type="button"
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`mobile-overlay${menuOpen ? ' open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map(({ num, label, href }) => (
          <a
            key={href}
            href={href}
            className={activeSection === href.slice(1) ? 'nav-active' : ''}
            onClick={close}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span className="nav-num">{num}</span>
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}

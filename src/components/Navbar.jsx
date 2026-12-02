import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LANGUAGES } from '../data/translations';

export default function Navbar({ theme, onToggleTheme, lang, onChangeLang, t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.certifications || 'Certifications', href: '#certifications' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand-mark" aria-label={PROFILE.brandName}>
          <span className="brand-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
              <path
                d="M24 20L12 32L24 44M40 20L52 32L40 44M35 16L29 48"
                stroke="#2DD4BF"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            Gellani <span className="brand-accent">Stack</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switcher" role="group" aria-label="Select language">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => onChangeLang(item.code)}
                title={item.name}
                aria-label={`Switch language to ${item.name}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            className="btn btn-primary btn-sm nav-cv-desktop"
          >
            <Download size={16} />
            {t.nav.downloadCv}
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={PROFILE.cvPath}
          download={PROFILE.cvFileName}
          className="btn btn-primary btn-sm"
          onClick={() => setMenuOpen(false)}
        >
          <Download size={16} />
          {t.nav.downloadCv}
        </a>
      </div>
    </header>
  );
}

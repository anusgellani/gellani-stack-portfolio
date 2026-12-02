import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand-mark" style={{ marginBottom: '4px' }}>
            <span>
              Gellani <span className="brand-accent">Stack</span>
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.tagline}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="Email via Gmail"
          >
            <Mail size={17} />
          </a>
          <a href="#home" className="icon-btn" aria-label="Back to top">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

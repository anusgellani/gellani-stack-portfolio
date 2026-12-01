import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { HIGHLIGHTS, PROFILE, TECH_MARQUEE } from '../data/portfolioData';

export default function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" />
              {t.hero.availability}
            </div>

            <h1 className="hero-name">
              {t.hero.greeting} <br />
              <span className="text-gradient">{PROFILE.name}</span>
            </h1>

            <p className="hero-role">{t.hero.role}</p>

            <p className="hero-desc">{t.hero.subtitle}</p>

            <div className="hero-ctas">
              <a href="#projects" className="btn btn-primary">
                {t.hero.viewProjects}
                <ArrowRight size={17} />
              </a>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="btn btn-secondary"
              >
                <Download size={17} />
                {t.hero.downloadCv}
              </a>
              <a href="#contact" className="btn btn-ghost">
                {t.hero.contactMe}
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Github size={16} />
                GitHub
              </a>
              <a href={`mailto:${PROFILE.email}`} className="social-chip">
                <Mail size={16} />
                {PROFILE.email}
              </a>
              <a href={PROFILE.phoneHref} className="social-chip">
                <Phone size={16} />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-inner">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="portrait-img"
                />
                <div className="portrait-overlay-card">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                      {PROFILE.brandName}
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: '#b4c2d4',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <MapPin size={13} />
                      {t.hero.locationShort}
                    </div>
                  </div>
                  <span className="play-badge">MERN • RN • Flutter</span>
                </div>
              </div>

              <div className="floating-badge">
                <Code2 size={17} color="#2dd4bf" />
                <span>{t.hero.badge}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="highlight-card">
              <div className="highlight-value">{item.value}</div>
              <div className="highlight-label">{item.label}</div>
              <div className="highlight-detail">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="marquee-band" aria-label="Core engineering technologies">
          <div className="marquee-track">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
              <span key={`${tech}-${idx}`} className="marquee-pill">
                <span className="marquee-dot" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

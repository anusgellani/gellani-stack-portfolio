import { Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function About({ t }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.about.eyebrow}</span>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-subtitle">{t.about.subtitle}</p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="btn btn-primary"
              >
                <Download size={17} />
                {t.about.downloadOfficialCv}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={16} />
                {t.about.linkedinProfile}
              </a>
            </div>
          </div>

          <div className="info-panel">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                marginBottom: '18px',
              }}
            >
              {t.about.snapshotTitle}
            </h3>
            <div className="info-list">
              <div className="info-row">
                <span className="info-key">{t.about.keys.name}</span>
                <span className="info-val">{PROFILE.name}</span>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.role}</span>
                <span className="info-val">{t.about.values.role}</span>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.brand}</span>
                <span className="info-val">{PROFILE.brandName}</span>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.location}</span>
                <span className="info-val">{PROFILE.location}</span>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.email}</span>
                <a href={`mailto:${PROFILE.email}`} className="info-val brand-accent">
                  {PROFILE.email}
                </a>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.phone}</span>
                <a href={PROFILE.phoneHref} className="info-val">
                  {PROFILE.phone}
                </a>
              </div>
              <div className="info-row">
                <span className="info-key">{t.about.keys.languages}</span>
                <span className="info-val">{t.about.values.languages}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

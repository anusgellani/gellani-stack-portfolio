import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience({ t }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.experience.eyebrow}</span>
          <h2 className="section-title">{t.experience.title}</h2>
          <p className="section-subtitle">{t.experience.subtitle}</p>
        </div>

        <div className="projects-grid">
          {EXPERIENCE.map((item) => (
            <article key={`${item.company}-${item.period}`} className="timeline-card" style={{ marginBottom: 0 }}>
              <div className="timeline-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="service-icon" style={{ marginBottom: 0 }}>
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.14rem', fontWeight: 700 }}>{item.role}</h3>
                    <div style={{ color: 'var(--accent-bright)', fontWeight: 600 }}>
                      {item.company} — {item.location}
                    </div>
                  </div>
                </div>
                <span className="period-pill">{item.period}</span>
              </div>

              <ul className="bullet-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

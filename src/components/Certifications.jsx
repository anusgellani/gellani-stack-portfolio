import { Award, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications({ t }) {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.certifications?.eyebrow || 'Credentials'}</span>
          <h2 className="section-title">{t.certifications?.title || 'Certifications & Training'}</h2>
          <p className="section-subtitle">
            {t.certifications?.subtitle || 'Professional certifications and technical training completed.'}
          </p>
        </div>

        <div className="certifications-grid">
          {CERTIFICATIONS.map((certification) => (
            <article key={certification.id} className="certification-card">
              <div className="certification-icon">
                <Award size={24} />
              </div>
              <div className="certification-content">
                <div className="certification-org">
                  {certification.organizationFull}
                  {certification.location && ` — ${certification.location}`}
                </div>
                <h3>{certification.title}</h3>
                {certification.duration && (
                  <div className="certification-meta">
                    <span>{certification.duration}</span>
                    {certification.startDate && certification.endDate && (
                      <span>{certification.startDate} – {certification.endDate}</span>
                    )}
                  </div>
                )}
                <div className="certification-status">
                  <CheckCircle2 size={16} />
                  {certification.status}
                </div>
                {certification.certificate && (
                  <div className="certificate-available">{certification.certificate}</div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

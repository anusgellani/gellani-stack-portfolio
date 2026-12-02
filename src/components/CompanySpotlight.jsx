import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/portfolioData';

export default function CompanySpotlight({ t }) {
  return (
    <section id="company" className="section">
      <div className="container">
        <div className="company-spotlight">
          <div className="company-spotlight-copy">
            <span className="company-status">
              <span className="company-status-dot" />
              {t.companySpotlight.status}
            </span>
            <span className="section-eyebrow">{t.companySpotlight.eyebrow}</span>
            <h2 className="company-spotlight-title">{COMPANY.name}</h2>
            <p className="company-founder-role">{COMPANY.role}</p>
            <p className="company-spotlight-description">
              {t.companySpotlight.description}
            </p>
            {COMPANY.website ? (
              <a
                href={COMPANY.website}
                target="_blank"
                rel="noopener noreferrer"
                className="company-spotlight-link"
              >
                {t.companySpotlight.visit}
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <span className="company-spotlight-link is-coming-soon" aria-disabled="true">
                {t.companySpotlight.comingSoon}
                <ArrowUpRight size={18} />
              </span>
            )}
          </div>

          <div className="company-spotlight-art" aria-hidden="true">
            <div className="company-spotlight-orbit" />
            <div className="company-spotlight-mark">NM</div>
            <span className="company-spotlight-caption">
              {t.companySpotlight.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

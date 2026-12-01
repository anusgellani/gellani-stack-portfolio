import { CheckCircle2 } from 'lucide-react';

export default function ValuesBanner({ t }) {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="values-banner">
          <div className="values-grid">
            <div>
              <span className="section-eyebrow">{t.valuesBanner.eyebrow}</span>
              <h2 className="section-title" style={{ color: '#f7f9fb' }}>
                {t.valuesBanner.title}
              </h2>
              <p style={{ color: '#cbd5e1', marginBottom: '12px', fontSize: '1.02rem' }}>
                {t.valuesBanner.mission}
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.94rem' }}>
                {t.valuesBanner.vision}
              </p>
            </div>

            <div className="pillars-grid">
              {t.valuesBanner.pillars.map((pillar) => (
                <div key={pillar} className="pillar-item">
                  <CheckCircle2 size={16} color="#2dd4bf" style={{ flexShrink: 0 }} />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

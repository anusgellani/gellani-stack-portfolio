import { Cpu, Database, Globe, Layers, Server, Smartphone, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICONS = {
  Cpu,
  Layers,
  Server,
  Smartphone,
  Database,
  Globe,
  Sparkles,
};

export default function Services({ t }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.services.eyebrow}</span>
          <h2 className="section-title">{t.services.title}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] || Layers;
            return (
              <article key={service.id} className="service-card">
                <div className="service-icon">
                  <Icon size={22} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="tag-row">
                  {service.deliverables.map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

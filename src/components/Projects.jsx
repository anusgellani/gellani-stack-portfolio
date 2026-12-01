import { useState } from 'react';
import { ExternalLink, Eye, Smartphone } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject, t }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.projects.eyebrow}</span>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-tab ${filter === item.id ? 'active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-preview">
                <div className="browser-chrome">
                  <div className="chrome-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="chrome-url">
                    {project.isMobilePortrait
                      ? 'play.google.com • Tcheede'
                      : project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                </div>

                {project.isMobilePortrait ? (
                  <div className="preview-media-box mobile-stage">
                    <div className="phone-mockup">
                      <img src={project.image} alt={`${project.title} Google Play screenshot`} />
                    </div>
                    <div className="mobile-stage-meta">
                      <span className="play-badge" style={{ marginBottom: '10px' }}>
                        <Smartphone size={13} />
                        Google Play Live
                      </span>
                      <h4>Tcheede</h4>
                      <p>
                        Published under <strong>Aloe_Fintech</strong>. Smart vouchers &amp;
                        mobile commerce experience on Android.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="preview-media-box">
                    <img
                      src={project.image}
                      alt={`${project.title} live website screenshot`}
                      className="preview-img"
                    />
                  </div>
                )}
              </div>

              <div className="project-body">
                <div className="project-meta-top">
                  <span className="project-cat">{project.categoryLabel}</span>
                  <span className="project-role">{project.role}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.summary}</p>

                <div className="tag-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={15} />
                    {project.liveLabel}
                  </a>

                  {project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={15} />
                      {project.secondaryLabel}
                    </a>
                  )}

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    <Eye size={15} />
                    {t.projects.caseStudy}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

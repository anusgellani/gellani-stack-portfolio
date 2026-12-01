import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, t }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="project-cat" style={{ marginBottom: '4px' }}>
              {project.categoryLabel} • {project.role}
            </div>
            <h3
              id="modal-project-title"
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="modal-preview-img"
          />

          <div className="case-grid">
            <div className="case-block">
              <h5>{t.projects.problem}</h5>
              <p>{project.problem}</p>
            </div>
            <div className="case-block">
              <h5>{t.projects.solution}</h5>
              <p>{project.solution}</p>
            </div>
            <div className="case-block">
              <h5>{t.projects.outcome}</h5>
              <p>{project.outcome}</p>
            </div>
          </div>

          <div className="tag-row" style={{ marginBottom: '22px' }}>
            {project.stack.map((tech) => (
              <span key={tech} className="tag-pill">
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              {project.liveLabel}
            </a>
            {project.secondaryUrl && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={16} />
                {project.secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

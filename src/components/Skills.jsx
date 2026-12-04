import { useState } from 'react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';

export default function Skills({ t }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);
  const categoryLabels = Object.fromEntries(
    SKILL_CATEGORIES.map((category) => [category.id, category.label]),
  );

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.skills.eyebrow}</span>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`filter-tab ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.name} className="skill-card">
              <div className="skill-card-main">
                {skill.icon && (
                  <img className="skill-logo" src={skill.icon} alt="" loading="lazy" />
                )}
                <div>
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-note">{skill.note}</div>
                </div>
              </div>
              <span className="skill-badge">{categoryLabels[skill.category]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

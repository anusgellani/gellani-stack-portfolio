export default function Process({ t }) {
  return (
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.process.eyebrow}</span>
          <h2 className="section-title">{t.process.title}</h2>
          <p className="section-subtitle">{t.process.subtitle}</p>
        </div>

        <div className="process-grid">
          {t.process.steps.map((step) => (
            <div key={step.num} className="process-card">
              <span className="process-num">STEP {step.num}</span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

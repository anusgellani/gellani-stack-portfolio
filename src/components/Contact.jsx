import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { PROFILE } from '../data/portfolioData';

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export default function Contact({ t }) {
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const getMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject || `Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState._honey) return;

    if (!Object.values(EMAILJS_CONFIG).every(Boolean)) {
      setStatus({ type: 'error', text: t.contact.emailConfigNotice });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formState.name,
          from_email: formState.email,
          reply_to: formState.email,
          subject: formState.subject,
          message: formState.message,
        },
        EMAILJS_CONFIG.publicKey
      );

      setStatus({
        type: 'success',
        text: t.contact.sentNotice,
      });
      setFormState({ name: '', email: '', subject: '', message: '', _honey: '' });
    } catch (error) {
      const detail =
        error instanceof Error
          ? error.message
          : error && typeof error === 'object' && 'text' in error
            ? String(error.text)
            : String(error);
      setStatus({
        type: 'error',
        text: `${t.contact.errorNotice} ${PROFILE.email}.`,
        detail,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="info-key">{t.contact.emailLabel}</div>
                  <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 600 }}>
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                title="Copy email"
              >
                {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="info-key">{t.contact.phoneLabel}</div>
                  <a href={PROFILE.phoneHref} style={{ fontWeight: 600 }}>
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy phone number"
                title="Copy phone"
              >
                {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="info-key">{t.contact.locationLabel}</div>
                  <div style={{ fontWeight: 600 }}>{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Linkedin size={16} />
                LinkedIn
                <ExternalLink size={14} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={16} />
                GitHub
                <ExternalLink size={14} />
              </a>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="btn btn-primary btn-sm"
              >
                <Download size={16} />
                {t.nav.downloadCv}
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                marginBottom: '18px',
              }}
            >
              {t.contact.formTitle}
            </h3>

            <input
              type="text"
              name="_honey"
              value={formState._honey}
              onChange={(e) => setFormState({ ...formState, _honey: e.target.value })}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="form-grid">
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Ali Khan"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">{t.contact.emailInputLabel}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">{t.contact.subjectLabel}</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Full-Stack Web App / Mobile App"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">{t.contact.messageLabel}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              {status.text && (
                <div className="form-feedback">
                  <p>{status.text}</p>
                  {status.detail && (
                    <>
                      <p style={{ marginTop: '6px', fontSize: '0.8rem', fontWeight: 400 }}>
                        {status.detail}
                      </p>
                      <p style={{ marginTop: '6px', fontSize: '0.8rem', fontWeight: 400 }}>
                        {t.contact.emailProviderHint}
                      </p>
                    </>
                  )}
                  {status.type === 'error' && (
                    <a
                      href={getMailtoHref()}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '10px' }}
                    >
                      <Mail size={15} />
                      {t.contact.openMailBtn}
                    </a>
                  )}
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <Send size={16} />
                {isSubmitting ? t.contact.sendingBtn : t.contact.submitBtn}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

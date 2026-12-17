import { useState } from 'react';
import { PROFILE_CONFIG } from '../data/edition';

export default function ClassifiedsContact({ edition, onOpenResume }) {
  const { contactSection } = edition;
  const isVi = edition.langLabel === 'Tiếng Việt';
  const [copied, setCopied] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDispatched(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="broadsheet-section" id="telegraph" aria-labelledby="telegraph-heading">
      <div className="section-header">
        <div className="section-header-left">
          <span className="section-kicker">{contactSection.kicker}</span>
          <h2 className="section-title" id="telegraph-heading">
            {contactSection.title}
          </h2>
        </div>
        <span className="section-folio">{contactSection.folio}</span>
      </div>

      <div className="classifieds-grid">
        {/* Left Column: Vintage Classified Ads & Directory */}
        <div className="classifieds-column">
          <div className="classified-ad is-coupon">
            <span className="coupon-scissors" aria-hidden="true">
              ✂
            </span>
            <h3 className="classified-ad-banner">★ {contactSection.adTitle} ★</h3>
            <p>{contactSection.adBody}</p>
            <ul className="manicule-list">
              {contactSection.adServices.map((service) => (
                <li key={service}>
                  <span className="manicule-hand" aria-hidden="true">
                    ☞
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="no-print" style={{ borderTop: '1px dotted var(--rule-medium)', paddingTop: '0.65rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  fontWeight: 600,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: 'var(--paper-rose-deep)',
                  marginBottom: '0.45rem',
                }}
              >
                ⎙ {isVi ? 'Tải nhanh CV 1 trang A4 (PDF / PNG):' : 'Quick 1-Page A4 CV Download (PDF / PNG):'}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="press-btn"
                  onClick={() => onOpenResume('general')}
                >
                  {isVi ? 'CV Chung (IT)' : 'General IT'}
                </button>
                <button
                  type="button"
                  className="press-btn"
                  onClick={() => onOpenResume('ba')}
                >
                  Business Analyst
                </button>
                <button
                  type="button"
                  className="press-btn"
                  onClick={() => onOpenResume('frontend')}
                >
                  Frontend &amp; UI/UX
                </button>
              </div>
            </div>
          </div>

          <div className="classified-ad directory-card" style={{ background: 'var(--paper-elevated)' }}>
            <h3 className="classified-ad-header">{contactSection.directoryTitle}</h3>
            <ul className="directory-links">
              <li>
                <span>EMAIL</span>
                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {PROFILE_CONFIG.email}
                </a>
              </li>
              <li>
                <span>PHONE</span>
                <a href={`tel:${PROFILE_CONFIG.phoneHref}`}>{PROFILE_CONFIG.phoneDisplay}</a>
              </li>
              <li>
                <span>GITHUB</span>
                <a href={PROFILE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
                  {PROFILE_CONFIG.githubHandle} ↗
                </a>
              </li>
              <li>
                <span>GITHUB (ARCHIVE)</span>
                <a href={PROFILE_CONFIG.githubArchiveUrl} target="_blank" rel="noopener noreferrer">
                  {PROFILE_CONFIG.githubArchiveHandle} ↗
                </a>
              </li>
              <li>
                <span>LINKEDIN</span>
                <a href={PROFILE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  {PROFILE_CONFIG.linkedinHandle} ↗
                </a>
              </li>
              <li>
                <span>FACEBOOK</span>
                <a href={PROFILE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer">
                  {PROFILE_CONFIG.facebookHandle} ↗
                </a>
              </li>
              <li>
                <span>LOCATION</span>
                <span>
                  {edition.langLabel === 'Tiếng Việt'
                    ? PROFILE_CONFIG.locationVi
                    : PROFILE_CONFIG.locationEn}
                </span>
              </li>
            </ul>

            <div className="office-hours-note">
              <div className="office-hours-head">✦ {contactSection.officeHoursTitle}</div>
              <p className="office-hours-body">{contactSection.officeHoursText}</p>
            </div>

            <button
              type="button"
              className="btn-outline copy-email-btn no-print"
              onClick={handleCopyEmail}
            >
              {copied ? contactSection.copiedEmail : `⎘ ${contactSection.copyEmail}`}
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Telegraph Dispatch Form */}
        <div className="telegraph-form-card">
          <div className="telegraph-header">
            <h3 className="telegraph-title">{contactSection.telegraphTitle}</h3>
            <span className="telegraph-code">{contactSection.telegraphCode}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="wire-name">{contactSection.nameLabel}</label>
                <input
                  id="wire-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder={contactSection.namePlaceholder}
                />
              </div>

              <div className="field">
                <label htmlFor="wire-email">{contactSection.emailLabel}</label>
                <input
                  id="wire-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder={contactSection.emailPlaceholder}
                />
              </div>

              <div className="field is-full">
                <label htmlFor="wire-subject">{contactSection.subjectLabel}</label>
                <input
                  id="wire-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder={contactSection.subjectPlaceholder}
                />
              </div>

              <div className="field is-full">
                <label htmlFor="wire-message">{contactSection.messageLabel}</label>
                <textarea
                  id="wire-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder={contactSection.messagePlaceholder}
                />
              </div>
            </div>

            <div className="telegraph-footer">
              <button type="submit" className="btn-ink">
                ✦ {contactSection.submitBtn}
              </button>

              {dispatched && (
                <span className="stamp-seal" role="status" aria-live="polite">
                  ★ {contactSection.sentStamp}
                </span>
              )}
            </div>

            {dispatched && (
              <p
                style={{
                  margin: '0.75rem 0 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                }}
              >
                {contactSection.sentNote}{' '}
                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {PROFILE_CONFIG.email}
                </a>
                .
              </p>
            )}
          </form>

          {contactSection.floralPhoto && (
            <div className="farewell-postcard no-print">
              <figure className="postcard-photo-col has-vintage-tape">
                <span className="vintage-tape" aria-hidden="true" />
                <div className="postcard-photo-wrap vintage-photo-stage">
                  <img
                    src={contactSection.floralPhoto}
                    alt={contactSection.floralCaption}
                    className="editorial-photo postcard-photo-img"
                    loading="lazy"
                  />
                </div>
              </figure>

              <div className="postcard-letter-col">
                <div className="postcard-top-row">
                  <div>
                    <div className="postcard-title">POST CARD</div>
                    <div className="postcard-sub">CARTE POSTALE • SAIGON</div>
                  </div>

                  <div className="postcard-stamp-cluster" aria-hidden="true">
                    <svg className="postmark-waves" viewBox="0 0 90 42" width="74" height="34">
                      <circle cx="20" cy="21" r="16" fill="none" stroke="currentColor" strokeWidth="1.1" />
                      <circle cx="20" cy="21" r="12" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 1.5" />
                      <text x="20" y="19.5" textAnchor="middle" fill="currentColor" fontSize="5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">SAIGON</text>
                      <text x="20" y="25.5" textAnchor="middle" fill="currentColor" fontSize="4.6" fontFamily="IBM Plex Mono, monospace">2026</text>
                      <path d="M 38 12 Q 48 8, 58 12 T 78 12 T 89 12" fill="none" stroke="currentColor" strokeWidth="1" />
                      <path d="M 38 18 Q 48 14, 58 18 T 78 18 T 89 18" fill="none" stroke="currentColor" strokeWidth="1" />
                      <path d="M 38 24 Q 48 20, 58 24 T 78 24 T 89 24" fill="none" stroke="currentColor" strokeWidth="1" />
                      <path d="M 38 30 Q 48 26, 58 30 T 78 30 T 89 30" fill="none" stroke="currentColor" strokeWidth="1" />
                    </svg>
                    <div className="postage-stamp">
                      <span className="postage-top">POSTAGE</span>
                      <span className="postage-icon">❦</span>
                      <span className="postage-val">SGN · 26</span>
                    </div>
                  </div>
                </div>

                <div className="postcard-lines">
                  <p className="postcard-note">{contactSection.floralCaption}</p>
                  <p className="postcard-note">
                    {isVi
                      ? 'Mọi lời mời hợp tác, phỏng vấn hay trao đổi kỹ thuật đều luôn được trân trọng và phản hồi sớm nhất.'
                      : 'Every collaboration note, interview invitation, or design chat is warmly welcomed and answered promptly.'}
                  </p>
                </div>

                <div className="postcard-signature">
                  — {PROFILE_CONFIG.fullName} · {PROFILE_CONFIG.author}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

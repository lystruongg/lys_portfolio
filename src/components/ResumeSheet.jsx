import { forwardRef } from 'react';

const ResumeSheet = forwardRef(function ResumeSheet({ cv, paperStyle }, ref) {
  const { labels } = cv;

  return (
    <article
      ref={ref}
      className="cv-a4-sheet"
      data-paper={paperStyle}
      aria-label={`${cv.name} - ${cv.roleBadge}`}
    >
      <div className="cv-sheet-frame">
        {/* Clean Top Folio (No newspaper jargon) */}
        <div className="cv-folio-top">
          <span>CURRICULUM VITAE</span>
          <span className="cv-folio-badge">{cv.roleBadge}</span>
          <span>2026</span>
        </div>

        {/* Clean Editorial Header */}
        <header className="cv-masthead">
          <div className="cv-identity">
            <h1 className="cv-name">{cv.name}</h1>
            <div className="cv-role-headline">{cv.headline}</div>
            <div className="cv-contact-rows">
              {[cv.contacts.info, cv.contacts.links].map((row, rowIdx) => (
                <div className="cv-contact-strip" key={rowIdx}>
                  {row.map((item, idx) => (
                    <span
                      key={item.label}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' }}
                    >
                      {idx > 0 && <span className="cv-contact-sep">•</span>}
                      {item.href ? (
                        <a
                          className="cv-inline-link"
                          href={item.href}
                          target={item.href.startsWith('tel:') ? undefined : '_blank'}
                          rel={item.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="cv-double-rule" />

        {/* Summary Strip */}
        <section className="cv-summary-band">
          <div className="cv-summary-label">{labels.summary}</div>
          <p className="cv-summary-text">{cv.summary}</p>
        </section>

        {/* Main 2-Column Body */}
        <div className="cv-body-grid">
          {/* Left Column: Projects + International Experience */}
          <div className="cv-col-main">
            <section>
              <h2 className="cv-sec-heading">
                <span>{labels.projects}</span>
                <span className="cv-sec-ornament">✦</span>
              </h2>
              <div className="cv-entry-list">
                {cv.projects.map((proj) => (
                  <div className="cv-entry" key={proj.title}>
                    <div className="cv-entry-head">
                      <h3 className="cv-entry-title">{proj.title}</h3>
                      <span className="cv-entry-period">{proj.period}</span>
                    </div>
                    <div className="cv-entry-meta">
                      <span>{proj.meta}</span>
                      <span className="cv-entry-links">
                        {proj.links.map((lk, i) => (
                          <span key={lk.href} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            {i > 0 && <span className="cv-contact-sep">·</span>}
                            <a
                              className="cv-entry-link"
                              href={lk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {lk.label}
                            </a>
                          </span>
                        ))}
                      </span>
                    </div>
                    <ul className="cv-bullets">
                      {proj.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="cv-sec-heading">
                <span>{labels.experience}</span>
                <span className="cv-sec-ornament">✦</span>
              </h2>
              <div className="cv-entry-list">
                {cv.experience.map((exp) => (
                  <div className="cv-entry" key={exp.role}>
                    <div className="cv-entry-head">
                      <h3 className="cv-entry-title">{exp.role}</h3>
                      <span className="cv-entry-period">{exp.period}</span>
                    </div>
                    <div className="cv-entry-meta">
                      <span>{exp.place}</span>
                    </div>
                    <ul className="cv-bullets">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Skills + Honors & Coursework + Education + Languages */}
          <aside className="cv-col-side">
            <section className="cv-side-box">
              <h2 className="cv-sec-heading">
                <span>{labels.skills}</span>
                <span className="cv-sec-ornament">❦</span>
              </h2>
              {cv.skills.map((skill) => (
                <div className="cv-skill-block" key={skill.group}>
                  <div className="cv-skill-group">{skill.group}</div>
                  <p className="cv-skill-items">{skill.items}</p>
                </div>
              ))}
            </section>

            <section className="cv-side-box">
              <h2 className="cv-sec-heading">
                <span>{labels.strengths}</span>
                <span className="cv-sec-ornament">❦</span>
              </h2>
              <ul className="cv-cert-list">
                {cv.strengths.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="cv-side-box">
              <h2 className="cv-sec-heading">
                <span>{labels.education}</span>
                <span className="cv-sec-ornament">❦</span>
              </h2>
              <div className="cv-edu-school">{cv.education.school}</div>
              <div className="cv-edu-degree">{cv.education.degree}</div>
              <div className="cv-edu-period">{cv.education.period}</div>
              <p className="cv-edu-detail">{cv.education.detail}</p>
            </section>

            <section className="cv-side-box">
              <h2 className="cv-sec-heading">
                <span>{labels.languages}</span>
                <span className="cv-sec-ornament">❦</span>
              </h2>
              {cv.languages.map((item) => (
                <div className="cv-lang-row" key={item.name}>
                  <div className="cv-lang-name">{item.name}</div>
                  <div className="cv-lang-note">{item.note}</div>
                </div>
              ))}
            </section>
          </aside>
        </div>

        {/* Minimal Footer */}
        <footer className="cv-colophon">
          <span>{labels.footerLeft}</span>
          <span>{labels.footerRight}</span>
        </footer>
      </div>
    </article>
  );
});

export default ResumeSheet;

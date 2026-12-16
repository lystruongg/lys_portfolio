import { PROFILE_CONFIG } from '../data/edition';

export default function CareerChronicle({ edition }) {
  const { chronicleSection } = edition;

  return (
    <section className="broadsheet-section" id="career-chronicle" aria-labelledby="chronicle-heading">
      <div className="section-header">
        <div className="section-header-left">
          <span className="section-kicker">{chronicleSection.kicker}</span>
          <h2 className="section-title" id="chronicle-heading">
            {chronicleSection.title}
          </h2>
        </div>
        <span className="section-folio">{chronicleSection.folio}</span>
      </div>

      <div className="chronicle-layout">
        {/* Main Career & Education Feed */}
        <div className="chronicle-feed">
          {chronicleSection.entries.map((entry) => (
            <article className="chronicle-item" key={`${entry.period}-${entry.role}`}>
              <div className="chronicle-head">
                <h3 className="chronicle-role">{entry.role}</h3>
                <span className="chronicle-period">{entry.period}</span>
              </div>
              <div className="chronicle-org">{entry.org}</div>
              <ul className="chronicle-points">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Aside: Core Values, Coursera Certificates & Personal Note */}
        <aside className="chronicle-aside">
          <div className="manifesto-box">
            <h3 className="sidebar-heading">
              <span>{chronicleSection.manifestoTitle}</span>
              <span style={{ color: 'var(--paper-rose-deep)' }}>[{chronicleSection.manifestoCode}]</span>
            </h3>
            <ol className="manifesto-list">
              {chronicleSection.manifesto.map((rule, idx) => (
                <li key={rule}>
                  <span className="manifesto-num">0{idx + 1}.</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="sidebar-box is-framed">
            <h3 className="sidebar-heading">
              <span>{chronicleSection.certificatesTitle}</span>
              <span style={{ color: 'var(--paper-rose-deep)' }}>[{chronicleSection.certificatesCode}]</span>
            </h3>
            <ul className="chronicle-points" style={{ marginBottom: '0.75rem', fontSize: '0.88rem' }}>
              {chronicleSection.certificates.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
            <a
              href={PROFILE_CONFIG.certificatesUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: 'var(--paper-rose-deep)',
              }}
            >
              {chronicleSection.certificatesLinkLabel}
            </a>
          </div>

          <div className="sidebar-box">
            <h3 className="sidebar-heading">
              <span>{chronicleSection.educationTitle}</span>
              <span style={{ color: 'var(--paper-rose-deep)' }}>NOTE</span>
            </h3>
            <p className="dispatch-body" style={{ fontSize: '0.9rem' }}>
              {chronicleSection.educationBody}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

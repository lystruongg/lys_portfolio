import { useState } from 'react';
import { PROFILE_CONFIG } from '../data/edition';
import PdfViewerModal from './PdfViewerModal';

export default function CareerChronicle({ edition }) {
  const { chronicleSection } = edition;
  const { achievements } = chronicleSection;
  const isVi = edition.langLabel === 'Tiếng Việt';
  const [activePdf, setActivePdf] = useState(null);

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

      {/* Top Row: Career Timeline + Core Values & Personal Note */}
      <div className="chronicle-layout">
        <div className="chronicle-feed">
          {chronicleSection.entries.map((entry) => (
            <article className="chronicle-item" key={`${entry.period}-${entry.role}`}>
              <div className="chronicle-head">
                <h3 className="chronicle-role">{entry.role}</h3>
                <span className="chronicle-period">{entry.period}</span>
              </div>
              <div className="chronicle-org">{entry.org}</div>
              <div className={entry.photo ? 'chronicle-entry-with-photo' : undefined}>
                <ul className="chronicle-points">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {entry.photo && (
                  <figure className="chronicle-photo-figure has-vintage-tape">
                    <span className="vintage-tape" aria-hidden="true" />
                    <div className="chronicle-photo-wrap vintage-photo-stage">
                      <img
                        src={entry.photo}
                        alt={entry.photoCaption || entry.org}
                        className="editorial-photo chronicle-photo-img"
                        loading="lazy"
                      />
                    </div>
                    {entry.photoCaption && (
                      <figcaption className="chronicle-photo-caption">
                        {entry.photoCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>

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

          <div className="sidebar-box">
            <h3 className="sidebar-heading">
              <span>{chronicleSection.educationTitle}</span>
              <span style={{ color: 'var(--paper-rose-deep)' }}>NOTE</span>
            </h3>
            {chronicleSection.personalPhoto && (
              <figure className="personal-heritage-figure has-vintage-tape">
                <span className="vintage-tape" aria-hidden="true" />
                <div className="personal-heritage-wrap vintage-photo-stage">
                  <img
                    src={chronicleSection.personalPhoto}
                    alt={chronicleSection.personalPhotoCaption || chronicleSection.educationTitle}
                    className="editorial-photo personal-heritage-img"
                    loading="lazy"
                  />
                </div>
                {chronicleSection.personalPhotoCaption && (
                  <figcaption className="chronicle-photo-caption">
                    {chronicleSection.personalPhotoCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <div className="personal-note-paragraphs">
              {chronicleSection.educationLines.map((line) => (
                <p className="dispatch-body" style={{ fontSize: '0.9rem' }} key={line}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Row: Strictly Separated Achievements (with 2 PDFs) & Coursera Certificates */}
      <div className="honors-certs-grid">
        {/* Box 1: Achievements & Official Academic PDFs */}
        <div className="sidebar-box is-framed honors-panel">
          <h3 className="sidebar-heading">
            <span>★ {achievements.title}</span>
            <span style={{ color: 'var(--paper-rose-deep)' }}>[{achievements.code}]</span>
          </h3>

          <div className="award-callout">
            <div className="award-callout-title">{achievements.awardTitle}</div>
            <div className="award-callout-sub">{achievements.awardSub}</div>
          </div>

          <div className="score-chips-grid">
            {achievements.highlights.map((item) => (
              <div className="score-chip" key={item.name}>
                <span className="score-chip-name">{item.name}</span>
                <span className="score-chip-val">{item.score}</span>
              </div>
            ))}
          </div>

          <div className="pdf-attachment-list no-print">
            {achievements.pdfs.map((pdf) => (
              <div className="pdf-attachment-card" key={pdf.id}>
                <div className="pdf-attachment-info">
                  <div className="pdf-attachment-title">📄 {pdf.title}</div>
                  <div className="pdf-attachment-meta">{pdf.meta}</div>
                </div>
                <div className="pdf-attachment-actions">
                  <button
                    type="button"
                    className="press-btn is-active"
                    onClick={() => setActivePdf(pdf)}
                  >
                    {achievements.viewPdfLabel}
                  </button>
                  <a
                    className="press-btn"
                    href={pdf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                    title={isVi ? 'Mở PDF ở tab mới' : 'Open PDF in new tab'}
                  >
                    ↗
                  </a>
                  <a
                    className="press-btn"
                    href={pdf.url}
                    download={pdf.filename}
                    style={{ textDecoration: 'none' }}
                  >
                    {achievements.downloadPdfLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Box 2: Coursera Certificates (Dedicated Separate Box) */}
        <div className="sidebar-box certs-panel">
          <h3 className="sidebar-heading">
            <span>❦ {chronicleSection.certificatesTitle}</span>
            <span style={{ color: 'var(--paper-rose-deep)' }}>[{chronicleSection.certificatesCode}]</span>
          </h3>

          <ul className="certs-editorial-list">
            {chronicleSection.certificates.map((cert, idx) => (
              <li key={cert}>
                <span className="cert-index">0{idx + 1}</span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 'auto', paddingTop: '0.9rem', borderTop: '1px dotted var(--rule-medium)' }}>
            <a
              className="btn-outline"
              href={PROFILE_CONFIG.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {chronicleSection.certificatesLinkLabel}
            </a>
          </div>
        </div>
      </div>

      <PdfViewerModal
        doc={activePdf}
        isVi={isVi}
        onClose={() => setActivePdf(null)}
      />
    </section>
  );
}
